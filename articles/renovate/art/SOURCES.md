# Sources of the drawings

The drawings in this folder, except the preview card, were made with an image model from Alexander Rudaev's own line drawing. They were not drawn by hand. No text or number comes from the model.

| File | What it is | Used by |
| --- | --- | --- |
| `house-line.png` | The opening drawing, pen line only, `#15171C` | the article |
| `house-field.png` | The opening drawing, colour field only, `#CDE9D9` | the article |
| `card.png` | The preview card, rendered by `tools/cards.mjs` from the article's own figures | link previews |
| `deck-wall.png`, `deck-plug-side.png`, `deck-plug-up.png`, `deck-key-1.png` to `deck-key-3.png` | A brick wall, a plug from two sides, three keys | the talk (`talks/renovate/`) |

## How they were made

The model was `gpt-image-2.6-sunburst`, through OpenAI's image edits endpoint. The opening drawing is from 16 November 2026, the talk's drawings from 19 November 2026.

In the opening drawing, the faint haze away from the strokes was removed and the ink set to one colour. It was then split into its line and its field, the gaps that the line left in the field were closed, and both layers were set to the article's colours. The two files were rebuilt from raw pixels, so they carry no metadata from the model.

In the talk, the slide code sets the ink of the keys and of the cut wall on slide 14.

## References given to the model

| Reference | For | Author | Licence |
| --- | --- | --- | --- |
| A line drawing (a crop of his LinkedIn banner) | the hand, in all drawings | Alexander Rudaev | own work, all rights reserved |
| [Door key for lock type BKS Janus on keyring (cropped)](https://commons.wikimedia.org/wiki/File:Door_key_for_lock_type_BKS_Janus_on_keyring_(cropped).jpg) | the keys | Pittigrilli | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [CEE-7-7-Stecker](https://commons.wikimedia.org/wiki/File:CEE-7-7-Stecker.jpg) | the plug | SomnusDe | public domain |
| [Textur einer Ziegelwand](https://commons.wikimedia.org/wiki/File:Textur_einer_Ziegelwand_20200704_DSC2676.jpg) | the wall | PantheraLeo1359531 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |

No photograph was used for the opening drawing. The photographs are not in this repository. Whether the share-alike licence of the key photograph applies to the drawn keys has not been checked.

Earlier drawings are kept under the tags `archive/renovate-deck-v1` and `archive/renovate-deck-art-unused`.
