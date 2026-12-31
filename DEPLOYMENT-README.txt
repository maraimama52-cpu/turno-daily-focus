Turno v2.9 — corrected deployment package

This package includes the four audio files in the required /audio directory.

Deploy the CONTENTS of this folder to the same Vercel project/root directory as index.html. Do not upload the ZIP itself as a nested folder. Required structure:

index.html
app.js
styles.css
sw.js
manifest.webmanifest
audio/rain.mp3
audio/forest.mp3
audio/public-library.mp3
audio/university-library.mp3

The app requests audio directly from the hosting server; the Service Worker does not intercept /audio/ requests. The Service Worker cache name and audio URL version were bumped to force clients to receive the updated app assets.

After deploying, test each audio preset on a second device. If a device still has the previous PWA installed, fully close and reopen it while online.

Note: public-library.mp3 and university-library.mp3 in the supplied source archive are byte-for-byte identical fallback copies. They are kept as separate paths so the university recording can be replaced independently later.
