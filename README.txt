Turno: Daily Focus - v2.5 build notes

WHAT CHANGED
- Adhkar: each dhikr has its own counter and progress bar. Istighfar, hawqala and salawat have 100-count targets. Progress is saved per day and resets when a new day starts. Each dhikr has a reset button.
- Focus ambience: four looped sounds (rain, forest, public library, university library) with a volume slider. Stopping the sound does not stop the focus timer.
- Removed the old "noise" and "study room" options.
- Alert tones remain: energetic, encouraging, calm (synthesized, no music).
- Service worker cache updated to turno-v2-5. Installation no longer fails if one file is missing. Ambience audio streams from the network and is not cached for offline use.
- iOS home-screen icon is now a PNG (apple-touch-icon).
- Manifest is Arabic and right-to-left.
- Logo unchanged.

INSTALLATION
1. Back up your previous Turno folder.
2. Replace the app files with the contents of this package. Keep the audio folder beside index.html.
3. Host over HTTPS (or localhost), then reopen the app.

BEFORE PUBLISHING
- audio/university-library.mp3 is NOT included yet. Add a file with that exact name to the audio folder. Until then, choosing "University library" shows an error message.
- Check the license of each audio file. Only publish sounds you own or that are licensed for redistribution (for example CC0 or CC-BY with attribution).
- Test the audio loops on a phone. Seams in short loops can be audible.

KNOWN LIMITS (unchanged)
- Reminders work only while the app or browser is open. Reliable reminders after closing the app need a push service.
