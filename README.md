## Credits

**Ahmed Abady** discovered the initial bug, and this project continues exposing and documenting it.

## ChatGPT Chat Limit Bypass

**Proof of Concept — Educational Purposes Only**

A browser extension that replaces the ChatGPT send button interface for testing and experimentation. Built for developers and testers who need to verify interface modifications and validate technical approaches.

⚠️ **DISCLAIMER**: This extension is provided **for educational and testing purposes only**. Circumventing service limitations may violate OpenAI's Terms of Service. Use responsibly and at your own risk. Users assume full responsibility for how they use this tool.

## Quick Start

### Installation (Choose Your Method)

#### Option 1: Download as ZIP (Easiest)

1. **Go to GitHub** and open [https://github.com/omar-ezeldin/chatgpt-limit-bypass-poc](https://github.com/omar-ezeldin/chatgpt-limit-bypass-poc)

2. **Download the ZIP file**
   - Click the green **"Code"** button (top-right)
   - Click **"Download ZIP"**
   - Your browser will download `chatgpt-limit-bypass-poc-main.zip`

3. **Extract the ZIP**
   - Right-click the downloaded ZIP file
   - Click **"Extract All"** (Windows) or just double-click (Mac)
   - Remember where you saved the folder

4. **Continue to "Load into Chrome"** (below)

#### Option 2: Clone with Git (For Developers)

```bash
git clone https://github.com/omar-ezeldin/chatgpt-limit-bypass-poc.git
cd chatgpt-limit-bypass-poc
```

Then continue to "Load into Chrome" (below)

### Load into Chrome

1. **Open Chrome Extensions page**
   - Type `chrome://extensions/` in your address bar and press Enter
   - Or go to **Menu** (⋮) → **More tools** → **Extensions**

2. **Enable Developer Mode**
   - Look for the toggle in the **top-right corner** labeled "Developer mode"
   - Click it to turn it ON (it will turn blue)

3. **Load the Extension**
   - Click the blue **"Load unpacked"** button that appears
   - Navigate to the folder you downloaded/extracted
   - Select the folder and click **"Select Folder"**

4. **Start Using**
   - The extension icon should now appear in your toolbar (top-right)
   - Go to ChatGPT (`https://chat.openai.com/`)
   - Click the extension icon
   - Click **"Toggle Bypass"** to enable or disable

### Status Indicator

The extension shows your current state:

- **Red dot + "Disabled"** — Bypass is OFF
- **Green dot + "Active"** — Bypass is ON

If you see an error message (red text), the extension encountered a problem. Click "Toggle Bypass" again to retry.

## Overview

This extension demonstrates a DOM-manipulation approach that targets the ChatGPT send button and inserts a replacement that remains visible while keeping the original hidden. It's intended for educational and testing purposes only.

## How It Works

1. **Content Script Injection** - The extension injects a content script into all web pages.
2. **DOM Targeting** - Identifies the ChatGPT send button using the selector `button#composer-submit-button[data-testid="send-button"]`.
3. **Button Replacement** - Inserts a replacement button that stays visible while the original is hidden.
4. **State Persistence** - Uses a MutationObserver to keep the original hidden and re-apply the replacement if the page modifies it.
5. **Keyboard Support** - The Enter key still works for sending messages.

## Architecture

```
├── manifest.json       # Extension configuration & metadata
├── popup.html          # Extension popup UI
├── popup.css           # Popup styling (dark theme, responsive)
├── popup.js            # Popup logic with error handling
├── content.js          # Content script for DOM manipulation
└── background.js       # (Optional) Background service worker
```

### Key Files Explained

- **manifest.json** — Tells Chrome about the extension (name, version, permissions)
- **popup.html / popup.css / popup.js** — The interface you see when you click the extension icon
- **content.js** — Runs on ChatGPT pages and replaces the send button
- **background.js** — Handles background tasks (if keyboard shortcuts are enabled)

## Troubleshooting

**Extension icon doesn't appear?**

- Make sure you're on `https://chat.openai.com/` or a compatible URL
- Try refreshing the page (Ctrl+R or Cmd+R)
- Check that the extension is enabled in `chrome://extensions/`

**Bypass doesn't seem to work?**

- Try clicking "Disable Bypass" then "Enable Bypass" again
- If you see a red error message, read it carefully—it explains what went wrong
- Reload the page and try again

**How do I remove the extension?**

- Go to `chrome://extensions/`
- Find "ChatGPT Chat Limit Bypass"
- Click the **Remove** button

**How do I update the extension?**

- Edit the files in your downloaded folder
- Go to `chrome://extensions/`
- Click the **Reload** icon next to the extension

## Technical Details

- **Language**: JavaScript (Vanilla, no frameworks)
- **Chrome API**: Scripting, Storage, activeTab
- **Permissions**: All URLs (needed to run on ChatGPT and other sites)
- **Method**: Content script DOM manipulation with MutationObserver
- **Design**: Dark theme, accessibility-focused (WCAG AA)

## Disclaimer

⚠️ **EDUCATIONAL PURPOSES ONLY**

This extension is provided **for educational and testing purposes only**. It is intended to demonstrate browser extension development techniques and DOM manipulation concepts.

**Important:**

- Circumventing service limitations may violate OpenAI's Terms of Service
- This is NOT an official tool and is NOT endorsed by OpenAI
- Use responsibly and understand the legal implications
- Users assume **full responsibility** for how they use this tool
- Do not use on systems you do not own or have permission to modify

**Legal Responsibility:** By using this extension, you acknowledge that you understand and accept full responsibility for any consequences, including potential violations of service terms, terms of service violations, or other legal issues.

## Status

This is a **proof of concept** and should not be used in production environments. It's intended for developers and testers conducting experiments with the ChatGPT interface.
