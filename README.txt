Turno: Daily Focus - v2.6 build notes

WHAT CHANGED
- Adhkar: each dhikr has its own counter and progress bar. Istighfar, hawqala and salawat have 100-count targets. Progress is saved per day and resets when a new day starts. Each dhikr has a reset button.
- Focus ambience: stable persistent audio player, app-relative audio URLs, looping playback, volume control and clearer playback diagnostics. Both library presets are included and playable.
- Removed the old "noise" and "study room" options.
- Alert tones remain: energetic, encouraging, calm (synthesized, no music).
- - Service worker cache updated to turno-v2-6 and preloads the four ambience tracks during installation.
- iOS home-screen icon is now a PNG (apple-touch-icon).
- Manifest is Arabic and right-to-left.
- Logo unchanged.

INSTALLATION
1. Back up your previous Turno folder.
2. Replace the app files with the contents of this package. Keep the audio folder beside index.html.
3. Host over HTTPS (or localhost), then reopen the app.

BEFORE PUBLISHING
- The supplied v2.5 archive did not contain a separate university-library recording. To ensure that preset works immediately, v2.6 includes a playable fallback copy of the supplied public-library recording under audio/university-library.mp3. Replace it later only if you have a distinct licensed university-library recording.
- Check the license of each audio file. Only publish sounds you own or that are licensed for redistribution (for example CC0 or CC-BY with attribution).
- Test the audio loops on a phone. Seams in short loops can be audible.

KNOWN LIMITS (unchanged)
- Reminders work only while the app or browser is open. Reliable reminders after closing the app need a push service.
