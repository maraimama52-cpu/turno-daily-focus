Turno v2.8 - Android audio delivery fix

IMPORTANT AUDIO CHANGE
- The previous build re-encoded the supplied tracks, but the Android screenshot still reported an unsupported media format.
- v2.8 removes the custom Service Worker audio/Range response handler entirely. Android Chrome now requests MP3 files through its native media/network pipeline.
- Audio URLs are resolved relative to the actual app.js location, which is safer for apps hosted in subfolders or launched from nested routes.
- The app keeps the existing MP3 recordings and alert tones. The four MP3 files remain beside index.html in the audio folder.

DEPLOYMENT
1. Upload the CONTENTS of this folder to the same directory where index.html and app.js are served. Do not upload the folder as an extra nested directory unless you also change the app URL to that directory.
2. Confirm that the deployed structure is:
   index.html
   app.js
   styles.css
   sw.js
   audio/rain.mp3
   audio/forest.mp3
   audio/public-library.mp3
   audio/university-library.mp3
3. Replace all previous files, especially sw.js and app.js. Keep the same app URL.
4. Open the app online once and wait for it to load the new version. Then close and reopen it.

DIAGNOSTIC NOTE
If audio still fails after this build, the hosting server is likely returning a 404/HTML page for the MP3 URL, or the old app files are still being served. The error message now points to the required folder placement rather than asking the user to change browser settings.

Existing user data is stored locally and is not intentionally reset by this update.
