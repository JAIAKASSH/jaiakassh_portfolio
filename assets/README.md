# Portfolio Media Guide

Keep your gallery selective—every photograph should add meaning to your story.  
No stock photos or certificate galleries are used anywhere on the site.

## How to add a real photograph

1. Save your image using the filename below (or update `src` in `../data.js`).
2. In `../data.js`, switch `available: false` to `available: true` for that item.

*(Keeping `available: false` until a file exists prevents 404 errors while showing a clean editorial placeholder frame.)*

## Suggested Filenames

### `achievements/`
- `itef-award.jpg` (`16:10`) — **Single** main photo for ITEF PDCE International Conference 2025.
- `recognition-01.jpg` (`16:10`) — Additional recognition / conference moment.
- `recognition-02.jpg` (`16:10`) — Additional technical event moment.

### `leadership/`
- `aws-event-stage.jpg` (`16:10`) — Speaking moment at AWS Student Community Day – Tiruvannamalai 2026.
- `aws-team.jpg` (`4:3`) — AWS Cloud Club team interaction.
- `aws-community.jpg` (`4:3`) — Community event activity.

### `projects/`
- `project-glucoguide.png` (`16:10`) — GlucoGuide screenshot.
- `project-transitiq.png` (`16:10`) — TRANSITIQ screenshot.
- `project-glitchbird.png` (`16:10`) — Glitch Bird screenshot.
- `project-aws-scd.png` (`16:10`) — AWS Student Community Day – SKPEC screenshot.
- `project-gradely.png` (`16:10`) — Gradely screenshot (inside expandable section).
- `project-blooddonation.png` (`16:10`) — Blood Donation Camp screenshot (inside expandable section).

### `personal/`
- `professional-portrait.jpg` (`4:5`) — Portrait shown in My Story & Gallery.

> Do not touch files inside `../frames/` (`frame-001.jpg` – `frame-096.jpg`)—they power the scroll-driven hero sequence.
