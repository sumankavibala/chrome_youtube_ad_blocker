# YouTube AdBlocker Pro

A powerful Chrome Extension to block all advertisements on YouTube, including the YouTube PWA.

## Features
- **Video Ad Skipping**: Automatically clicks "Skip" buttons as soon as they appear.
- **Ad Fast-Forwarding**: Non-skippable ads are automatically sped up and muted.
- **UI Cleanup**: Hides banner ads, overlays, and sidebar promotions.
- **Network Blocking**: Blocks ad-serving domains for a cleaner experience.
- **PWA Support**: Works on both the YouTube website and the Progressive Web App.

## Installation Instructions

1. **Download/Clone** this repository to your local machine.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable **"Developer mode"** by toggling the switch in the top right corner.
4. Click on the **"Load unpacked"** button.
5. Select the folder where you saved these files (`c:\Users\Suman\Desktop\chrome_youtube_ad_blocker`).
6. The extension is now installed and active!

## How it Works
- `manifest.json`: Configuration for the extension (Manifest V3).
- `rules.json`: Network-level blocking rules.
- `content.js`: JavaScript that handles ad skipping and dynamic UI cleanup.
- `styles.css`: CSS that hides static ad elements.

---
*Note: Make sure to disable other ad-blockers if they conflict with YouTube's anti-adblock detection.*
