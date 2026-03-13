# Mirox Extension

A Chrome extension that adds **Reply AI** and **Quote AI** buttons to every tweet on X.com.

## Installation

1. Open Chrome → `chrome://extensions/`
2. Enable **Developer mode**
3. Click **Load unpacked** → select this `extension` folder
4. Open the popup and enter your Groq API key

## How it works

- Reads the tweet and surrounding thread context
- Calls Groq API directly using **your own API key**
- Inserts the generated text into the X.com composer

## Files

```
extension/
├── manifest.json        — Extension config
├── popup.html           — Popup UI (API key setup + stats)
└── src/
    ├── background/      — Service worker, calls Groq API
    ├── content/         — Injects buttons into X.com
    ├── popup/           — Popup logic
    └── styles/
        └── content.css  — Styles for injected buttons
```

## Get a Groq API key

Free at [console.groq.com](https://console.groq.com) — 30 req/min on free tier.
