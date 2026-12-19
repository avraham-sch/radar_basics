# Radar basics

A small learning environment for radar basics, grown one topic at a time.

- `tree.html` – the trade-off tree: which radar properties change which others, with video clips. Open it by double-clicking.
- `tree-data.js` – everything the tree shows (bubbles, links, explanations, clip times).
- `tree.html?physics` – the same page with other bubbles: the physics and electronics behind the radar. Nature on the left, electronic parts on the right, and in the middle the tree bubbles they decide. Open it with the button at the top of the tree.
- `physics-data.js` – everything that second page shows.
- `playground.html` – one tab per trade-off (how far, false alarms vs misses, antenna beam, frequency, distance or speed, range resolution, pulse rate, speed resolution, car radar bandwidth, everything). Each tab has a question, a few sliders, "try this" suggestions, the results and a live picture. Written from textbook formulas; it reuses the bubble names from `tree-data.js`. New topics go in the `TOPICS` list.

Not in git (see `.gitignore`): `videos/` (downloaded YouTube videos, personal study only), `code/` (Marshall Bruner's published code, "for reference only"), `transcripts/` (captions).
