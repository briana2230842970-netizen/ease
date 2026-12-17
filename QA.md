# EASE website verification

## Browser checks

Microsoft Edge rendered the local HTML at a desktop viewport of 1920 × 1080 and a mobile viewport of 390 × 844. The included full-page PNGs show the Overview in both layouts at 2× raster density.

| Check | Observed result |
| --- | --- |
| Desktop and mobile home | Large original product render, desktop navigation and mobile foldout displayed. |
| Mobile navigation | Opened the menu and navigated to Together. |
| Product explorer | Rear view updated, the ankle hotspot opened its description, and Enlarge Detail opened the source ankle rendering. |
| Socket proposed pathway | Shell Vent selected and updated the highlighted region and detail crop. |
| Design evolution | Final Form replaced the structure study with the original final-form sketches. |
| Mechanical details | Movement Positions replaced the four-bar assembly image with the source movement overlay. |
| Foot comparison | Adaptive Foot replaced the biological diagram with the adaptive design on the uneven surface. |
| Materials | Resin and Rubber changed the source image, callout and detail. |
| Walk with me | Four example entries updated the preview. Preview focused the card, Save as Image produced a PNG, and Reset cleared the entries and preview. |
| Project PDF | Header link opened the included PDF viewer. |

## File and content checks

- Six English HTML pages were checked for one H1, one current navigation indicator, unique IDs and alt attributes on images.
- 199 local asset, page, fragment and control references resolved. All 45 shipped WebP assets decoded using Pillow.
- The eight-page PDF matches the local original byte for byte. Sections and text were reviewed in page order against that document.
- JavaScript passed Node’s syntax check. The card implementation contains no networking, cookie or browser-storage APIs.
- The previous design discussion and extracted captions from 14 UI boards informed composition. Visual review of the individual boards was limited by the Library image transfer timing out.

The headless browser could not launch in the managed environment, so browser verification was performed manually. The complete viewport sweep, real-device Safari verification, touch swipe and post-deployment Germany access remain unverified. No public deployment was performed.
