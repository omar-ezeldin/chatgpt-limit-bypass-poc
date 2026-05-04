## ChatGPT Chat Limit Bypass

**Proof of Concept**

A browser extension proof-of-concept that replaces the ChatGPT send button interface for testing and experimentation.

## Overview

This extension demonstrates a DOM-manipulation approach that targets the ChatGPT send button and inserts a replacement that remains visible while keeping the original hidden. It's intended for educational and testing purposes only.

## Purpose

This is a **proof of concept** implementation created for educational and testing purposes. It illustrates how browser extensions can interact with web applications through content scripts and MutationObservers.

## How It Works

1. **Content Script Injection** - The extension injects a content script into pages matching the configured `content_scripts` pattern.
2. **DOM Targeting** - Identifies the ChatGPT send button using selector `button#composer-submit-button[data-testid="send-button"]`.
3. **Button Replacement** - Inserts a replacement button. The replacement intentionally does not use the original element's `id` or `data-testid` so it won't be hidden by observers that target the original.
4. **Observer Pattern** - Keeps the original hidden and re-applies the replacement if the page reinserts or modifies the original button.
5. **Enter Key Handling** - The content script listens for the Enter key and triggers the replacement (or the original) so keyboard submission still works.

## Installation

1. Clone or download this repository
2. Open `chrome://extensions/` in Chrome/Chromium
3. Enable "Developer mode" (top-right toggle)
4. Click "Load unpacked" and select this directory

## Usage

1. Navigate to ChatGPT (`https://chat.openai.com/`)
2. Click the extension icon in the toolbar
3. Click "Activate Bypass"
4. The interface modification will be applied to the active tab. If you change the extension code, reload the unpacked extension to apply updates.

## Architecture

```
├── manifest.json       # Extension configuration
├── popup.html          # Extension popup UI
├── popup.css           # Popup styling
├── popup.js            # Popup logic and execution handler
└── content.js          # Content script for DOM manipulation
```

### manifest.json

Defines the extension metadata, permissions, and content script injection points.

### popup.js & popup.html

Provides the user interface for triggering the bypass on the active tab.

### content.js

Contains the DOM manipulation logic that:

- Hides the original send button and prevents it from being re-shown.
- Inserts a visible replacement button that delegates clicks to the original control when possible.
- Listens for the Enter key and triggers the replacement/original so keyboard submission still works.

## Technical Details

- **API Used**: Chrome Scripting API
- **Permissions**: `scripting`, `storage`, `activeTab`, host permissions for all URLs
- **Target**: ChatGPT web interface
- **Method**: Content script DOM replacement with MutationObserver for state persistence

## Disclaimer

This extension is provided for educational and testing purposes only. Circumventing service limitations may violate OpenAI's Terms of Service. Use responsibly; users assume full responsibility for how they use this tool.

## Status

This is a proof of concept and should not be used in production environments.
