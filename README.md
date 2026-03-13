<div align="center">

```
███╗   ███╗██╗██████╗  ██████╗ ██╗  ██╗
████╗ ████║██║██╔══██╗██╔═══██╗╚██╗██╔╝
██╔████╔██║██║██████╔╝██║   ██║ ╚███╔╝ 
██║╚██╔╝██║██║██╔══██╗██║   ██║ ██╔██╗ 
██║ ╚═╝ ██║██║██║  ██║╚██████╔╝██╔╝ ██╗
╚═╝     ╚═╝╚═╝╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═╝
```

**AI-powered Reply & Quote tweets for X/Twitter**  
Free. Open source. Runs on your machine. No accounts. No subscriptions.

[![License: BUSL-1.1](https://img.shields.io/badge/License-BUSL--1.1-green.svg)](./LICENSE)
[![Built with Groq](https://img.shields.io/badge/AI-Groq%20%C2%B7%20Llama%203.3%2070B-orange)](https://console.groq.com)
[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-blue)](https://developer.chrome.com/docs/extensions/)
[![Next.js](https://img.shields.io/badge/Web-Next.js%2014-black)](https://nextjs.org)

---

*Built by [Ruthwik Reddy](https://x.com/Reddy2399) · [mirox.online](https://mirox.online)*

</div>

---

## What is Mirox?

Mirox adds two buttons to every tweet on X.com — nothing more, nothing less.

| Button | What it does |
|--------|-------------|
| **⚡ Reply** | Reads the tweet + thread context, generates a sharp contextual reply in ~2 seconds, inserts it into the composer |
| **💬 Quote** | Generates a compelling quote tweet that adds perspective or value to the original |

**No servers. No accounts. No data collection.**  
Your Groq API key lives in your browser. The generation counter lives on your PC.  
Nothing ever leaves your machine except the direct API call you initiate.

---

## Requirements

Before you start, make sure you have:

- **Node.js 18+** — [download here](https://nodejs.org)
- **Google Chrome** browser
- **A free Groq API key** — [get one in 60 seconds](https://console.groq.com)

---

## Quick Start

> **Total time: ~3 minutes**

### Step 1 — Get your free Groq API key

1. Go to [console.groq.com](https://console.groq.com)
2. Sign up (it's free, no credit card needed)
3. Click **API Keys** → **Create API Key**
4. Copy your key — it looks like `gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

> Groq's free tier includes **30 requests/minute** with Llama 3.3 70B.  
> That's more than enough for daily personal use.

---

### Step 2 — Download the project

**Option A — Git clone (recommended)**
```bash
git clone https://github.com/Reddy-4/mirox.git
cd mirox
```

**Option B — Download ZIP**  
Click the green **Code** button on GitHub → **Download ZIP** → extract it.

---

### Step 3 — Install dependencies

```bash
npm install
```

This installs everything the web app needs. Takes about 30 seconds.

---

### Step 4 — Load the Chrome Extension

This is the main thing you need. No server required just for the extension.

```
1. Open Chrome
2. Go to: chrome://extensions/
3. Toggle ON "Developer mode" (top-right corner)
4. Click "Load unpacked"
5. Select the /extension folder inside the mirox project
6. The Mirox icon will appear in your Chrome toolbar
```

---

### Step 5 — Add your Groq API key

```
1. Click the Mirox icon in your Chrome toolbar
2. Paste your Groq API key (starts with gsk_...)
3. Click "Save & Activate"
4. The popup will show "Groq Connected ✓"
```

**That's it.** Open [x.com](https://x.com) — you'll see ⚡ Reply and 💬 Quote buttons on every tweet.

---

## Optional: Run the Web App

The Chrome extension works completely standalone. But if you also want to run the website locally:

```bash
# 1. Create your environment file
cp .env.example .env.local
```

Open `.env.local` in any text editor and add your key:

```env
# Get your free key at: https://console.groq.com
GROQ_API_KEY=gsk_your_key_here
```

Then run:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## How It Works

```
You click ⚡ Reply on a tweet
          │
          ▼
Extension reads:
  • The main tweet text
  • Any quoted tweet inside it  
  • Top replies for thread context
          │
          ▼
Sends directly to Groq API
using YOUR key stored in Chrome locally
          │
          ▼
Llama 3.3 70B generates a
contextual, human-sounding reply
          │
          ▼
Text is inserted into
the X.com composer instantly
          │
          ▼
Your local counter goes up by 1
(stored on your PC only, never sent anywhere)
```

---

## Project Structure

```
mirox/
│
├── extension/                  ← Load THIS in Chrome
│   ├── manifest.json           — Extension configuration
│   ├── popup.html              — Popup UI (API key + your stats)
│   └── src/
│       ├── background/
│       │   └── index.js        — Service worker, calls Groq directly
│       ├── content/
│       │   └── index.js        — Injects Reply/Quote buttons into X.com
│       ├── popup/
│       │   └── index.js        — Popup logic
│       └── styles/
│           └── content.css     — Styles for the injected buttons
│
├── src/                        ← Optional Next.js web app
│   ├── app/
│   │   ├── page.tsx            — Landing page (mirox.online)
│   │   ├── api/generate/       — Optional API proxy route
│   │   ├── privacy/            — Privacy policy page
│   │   └── terms/              — Terms of use page
│   └── lib/
│       ├── ai.ts               — Groq API integration
│       └── utils.ts            — Utility functions
│
├── .env.example                ← Copy to .env.local, add your key
├── LICENSE                     — BUSL-1.1 (read before commercial use)
└── README.md
```

---

## Environment Variables

For the web app only. The Chrome extension does **not** need this — it uses the key you enter in the popup.

| Variable | Required | Description |
|----------|----------|-------------|
| `GROQ_API_KEY` | Yes | Your Groq API key from [console.groq.com](https://console.groq.com) |

That's the only variable. No database, no auth, no payment keys.

---

## Deploying the Web App (Optional)

If you want to host the website yourself:

**Vercel (easiest)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add your environment variable when prompted, or in the Vercel dashboard:
# GROQ_API_KEY = gsk_your_key_here
```

**Self-hosted**
```bash
npm run build
npm start
```

---

## Troubleshooting

**Extension buttons not showing on X.com**
- Make sure Developer Mode is ON in `chrome://extensions/`
- Try refreshing the X.com tab after loading the extension
- Check that the extension shows as "Enabled" (not greyed out)

**"GROQ_API_KEY not set" error**
- Make sure you created `.env.local` (not just `.env.example`)
- The key must start with `gsk_`
- Restart the dev server after adding the key: `Ctrl+C` then `npm run dev`

**API key not working in the extension**
- Double-check the key was copied in full — they're long
- Make sure it starts with `gsk_`
- Generate a new key at [console.groq.com](https://console.groq.com) if needed

**"Rate limit exceeded" from Groq**
- Groq's free tier allows 30 requests/minute
- Wait a minute and try again
- Upgrade your Groq plan if you need higher limits

---

## FAQ

**Does Mirox store my API key anywhere online?**  
No. Your key is saved only in Chrome's local extension storage on your machine. It never leaves your device.

**Does Mirox track what I generate?**  
No. The counter in the popup is local-only. Nothing is sent to any server.

**Is the Groq API actually free?**  
Yes — Groq's free tier includes 30 requests/minute with Llama 3.3 70B. No credit card required.

**Can I use this for my business Twitter account?**  
Personal use is free and unlimited. Any commercial use requires a license — see below or contact me.

**Can I modify the code?**  
Yes, for personal non-commercial use. Fork it, change it, make it your own.

---

## License

This project is licensed under the **[Business Source License 1.1 (BUSL-1.1)](./LICENSE)**.

```
✅ Free for personal use — forever
✅ Fork it, modify it, self-host it
✅ Share it with others (non-commercially)

❌ Cannot sell it or a derivative
❌ Cannot offer it as a paid SaaS/service
❌ Cannot use commercially without a license
```

> After 4 years from each release date, the code automatically becomes **MIT** (fully open source, no restrictions).

**Want to use Mirox commercially?** Reach out — I'm open to it.

---

## About the Creator

<table>
  <tr>
    <td>
      <strong>Ruthwik Reddy</strong><br/>
      I built Mirox because I was tired of staring at a blank reply box.<br/>
      One click should be enough.<br/><br/>
      <a href="https://x.com/Reddy2399">𝕏 @Reddy2399</a> &nbsp;·&nbsp;
      <a href="https://mirox.online">mirox.online</a>
    </td>
  </tr>
</table>

---

## Contributing

Found a bug? Want to improve something? Contributions are welcome for non-commercial improvements.

```bash
# 1. Fork the repo on GitHub

# 2. Clone your fork
git clone https://github.com/Reddy-4/mirox.git

# 3. Create a branch
git checkout -b fix/your-improvement

# 4. Make your changes, then commit
git commit -m "fix: describe what you changed"

# 5. Push and open a Pull Request
git push origin fix/your-improvement
```

---

<div align="center">

Made with intent by **Ruthwik Reddy**

[mirox.online](https://mirox.online) · [X @miraborhade](https://x.com/Reddy2399) · [License](./LICENSE)

</div>
