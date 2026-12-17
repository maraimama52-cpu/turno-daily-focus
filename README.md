# Turno: Daily Focus — v0.5

A bilingual Arabic/English focus and life-balance PWA prototype.

## Run locally
Serve this folder from `localhost` (recommended) or deploy it to an HTTPS static host. Opening `index.html` directly with `file://` does not enable service workers or browser notifications.

## Install as a web app
1. Deploy the folder to an HTTPS host.
2. Open the site in a supported browser.
3. Use the browser's Install / Add to Home Screen option.
4. Allow notifications only if you want session-end and daily reminder alerts.

## v0.5 changes
- Focus screen: type any focus length (1–180 min) and break length (1–60 min) directly, without opening Settings. Values are saved and mirrored in Settings.
- The break now starts automatically when a focus session ends, as in Pomodoro. After every fourth session of the day the long break is used. After a break the app returns to a ready focus session.
- Louder completion alert for both focus end and break end (compressed multi-tone chime, vibration where supported, notification for break end).
- Monthly analytics fixed on phones (no horizontal overflow, real month length, compact labels).
- Service-worker cache bumped to turno-v05 so the update is picked up. Logo and everything else unchanged.

## v0.4 improvements
- Replaced the text-only brand mark with a visible Turno SVG logo in the desktop sidebar and mobile header.
- Updated the app icon in SVG, 192px PNG, and 512px PNG formats.
- Removed the old Arabic `د` avatar fallback; the neutral fallback is now `T` in both languages.
- Replaced the vague static “gentle insight” with simple, transparent observations derived from recorded sessions and time by life area.
- Added a short three-tone completion chime using the Web Audio API, initiated after the user starts the timer.
- Added optional daily motivational browser reminders with a user-selected time and short emoji messages.
- Added richer, distinct colors to analytics bars and life-area progress indicators.
- Updated service-worker cache version and included PNG app icons; added notification-click handling.
- Kept the existing `dawr_v02` localStorage key so existing v0.2/v0.3 data in the same browser profile can still be read.

## Important limitations — not Google Play release-ready
- This is still a web app/PWA, not a signed Android App Bundle (AAB). It is not ready to upload to Google Play.
- Session-end sound and browser notifications are best-effort. Sound can be blocked or delayed when the browser is suspended, the device is silent, or system settings restrict it.
- Daily reminders are checked while the app/browser is open. They are **not guaranteed** after the app/browser is closed. Reliable scheduled notifications require a native Android implementation or a server-backed Web Push system (including push subscription and a sending service).
- There is no account system, cloud sync, cloud backup, or remote notification backend. Data remains in this browser/device.
- No physical Android/iOS device testing or Play policy review has been completed. Installability and offline behavior must be tested on target devices.
- A production Google Play release additionally needs an Android packaging/build pipeline, app signing, privacy policy, data-safety declarations, store assets, and Play Console review.

## Data safety
The app stores tasks, sessions, settings, and reminder preferences in browser local storage. Clearing browser/site data can erase them. Do not use this prototype as the sole copy of important information.
