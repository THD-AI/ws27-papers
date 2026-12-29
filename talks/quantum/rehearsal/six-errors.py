# Distance 3, three rounds, 0.1% noise: which single errors does each decoder get wrong,
# with the simulator's default split of combined errors and with a split by kind of check?
# Needs stim 1.16.0 and pymatching 2.4.0. Runs in about a second.
import numpy as np, pymatching, stim

def split_by_kind(circuit):
    dem = circuit.detector_error_model()
    at = circuit.get_detector_coordinates()
    kind = {d: int(round(c[0] + c[1])) // 2 % 2 for d, c in at.items()}
    first = {kind[d] for d, c in at.items() if c[2] == 0}
    assert len(first) == 1                      # the kind that sees the stored value
    own = first.pop()
    out = stim.DetectorErrorModel()
    for e in dem.flattened():
        if e.type != "error":
            out.append(e); continue
        t = e.targets_copy(); parts = []
        for k in (own, 1 - own):
            part = [x for x in t if x.is_relative_detector_id() and kind[x.val] == k]
            assert len(part) <= 2
            if part:
                parts.append(part + ([x for x in t if x.is_logical_observable_id()] if k == own else []))
        flat = []
        for p in parts:
            flat += ([stim.target_separator()] if flat else []) + p
        out.append("error", e.args_copy()[0], flat)
    return out

for basis in "zx":
    p = 0.001
    c = stim.Circuit.generated(f"surface_code:rotated_memory_{basis}", distance=3, rounds=3,
        after_clifford_depolarization=p, before_round_data_depolarization=p,
        before_measure_flip_probability=p, after_reset_flip_probability=p)
    errors = [e for e in c.detector_error_model().flattened() if e.type == "error"]
    for name, dem in (("default split", c.detector_error_model(decompose_errors=True)), ("split by kind", split_by_kind(c))):
        wrong = {}
        for corr in (False, True):
            m = pymatching.Matching.from_detector_error_model(dem, enable_correlations=corr)
            wrong[corr] = 0
            for e in errors:
                s = np.zeros(dem.num_detectors, np.uint8); value = 0
                for t in e.targets_copy():
                    if t.is_relative_detector_id(): s[t.val] ^= 1
                    else: value ^= 1
                wrong[corr] += int(m.decode(s, enable_correlations=corr)[0] != value)
        print(f"memory {basis}, {name}: {len(errors)} single errors, plain wrong {wrong[False]}, correlated wrong {wrong[True]}")
