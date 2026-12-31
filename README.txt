TURNO DAILY FOCUS — FINAL AUDIO EDITION

This package is based on Turno v2.6 Final, preserving its Arabic/English interface,
RTL/LTR switching, task and goal features, themes, reminders, notifications, and focus timer.

FOCUS AMBIENCE FILES (bundled locally in ./audio/)
- rain.mp3              Soft continuous rainfall with restrained high frequencies.
- forest.mp3            Gentle foliage/wind ambience with sparse distant bird calls.
- public-library.mp3    Quiet library room tone with occasional soft page/footstep movement.
- university-library.mp3  Quiet study-hall room tone with subtle pencil/page/keyboard activity.

All four tracks are original, procedurally generated audio loops, encoded as stereo MP3
at 44.1 kHz / 160 kbps. No external audio URLs or third-party audio hosting are required.
The university library preset now points to its own bundled file.

DEPLOYMENT
Upload/extract the CONTENTS of this folder to the repository root (not the ZIP itself).
The following must sit together at the root: index.html, app.js, styles.css, sw.js,
manifest.webmanifest, and the audio/ folder. The audio/ folder must contain all four MP3 files.
For Vercel, the project Root Directory must be the folder containing index.html.

The service-worker cache was versioned as turno-v2-7-focus-audio so installed copies
can replace the previous cache and request the updated audio files.
