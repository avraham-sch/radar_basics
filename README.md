# Radar basics

A small learning environment for radar basics, grown one topic at a time.

- `tree.html` – the trade-off tree: which radar properties change which others, with video clips. Open it by double-clicking.
- `tree-data.js` – everything the tree shows (bubbles, links, explanations, clip times).
- `tree.html?physics` – the same page with other bubbles: the physics and electronics behind the radar. Nature on the left, electronic parts on the right, and in the middle the tree bubbles they decide. Open it with the button at the top of the tree.
- `physics-data.js` – everything that second page shows.
- `playground.html` – one tab per trade-off (how far, false alarms vs misses, antenna beam, frequency, distance or speed, range resolution, pulse rate, speed resolution, car radar bandwidth, everything). Each tab has a question, a few sliders, "try this" suggestions, the results and a live picture. Written from textbook formulas; it reuses the bubble names from `tree-data.js`. New topics go in the `TOPICS` list.
- `he.js` – all the Hebrew, next to the English it translates, and the button that switches the language. To correct a translation, change it there. `node check-he.js` lists texts that have no Hebrew yet (they show in English).
- `index.html` – the front page of the website: goes straight to the tree.
- `lib/` – KaTeX (draws the formulas) and Fira Code (the lettering), so nothing has to come from the internet. The fonts are packed inside the two css files.
- `make_offline.py` – builds the no-internet versions in `share/`: a folder with the videos for your own computers, a small zip without them for other people, and `share/website/`, the files of the website. Run `python make_offline.py` again after changing a page.

Opened from disk, the clips play from `videos/`; on a website they play from YouTube.

Not in git (see `.gitignore`): `videos/` (downloaded YouTube videos, personal study only), `code/` (Marshall Bruner's published code, "for reference only"), `transcripts/` (captions).
