# ChatGPT Chat Limit Bypass

**Proof of Concept**

A browser extension that bypasses ChatGPT's chat message limitations by intercepting and replacing the send button interface.

## Overview

This extension demonstrates a method to circumvent ChatGPT's built-in message rate limiting and chat restrictions through DOM manipulation. It targets the send button element and replaces it with a custom implementation.

## Purpose

This is a **proof of concept** implementation created for educational and testing purposes. It illustrates how browser extensions can interact with web applications through content scripts and DOM manipulation techniques.

## How It Works

1. **Content Script Injection** - The extension injects a content script into all pages
2. **DOM Targeting** - Identifies the ChatGPT send button using selector `button#composer-submit-button[data-testid="send-button"]`
3. **Button Replacement** - Replaces the original button with a modified version
4. **Observer Pattern** - Maintains the replacement state using a MutationObserver

## Installation

1. Clone or download this repository
2. Open `chrome://extensions/` in Chrome/Chromium
3. Enable "Developer mode" (top-right toggle)
4. Click "Load unpacked" and select this directory

## Usage

1. Navigate to ChatGPT
2. Click the extension icon in the toolbar
3. Click "Activate Bypass" button
4. The interface modification will be applied to the active tab

## Architecture

```
├── manifest.json       # Extension configuration
├── popup.html         # Extension popup UI
├── popup.css          # Popup styling
├── popup.js           # Popup logic and execution handler
└── content.js         # Content script for DOM manipulation
```

### manifest.json
Defines the extension metadata, permissions, and content script injection points.

### popup.js & popup.html
Provides the user interface for triggering the bypass on the active tab.

### content.js
Contains the DOM manipulation logic that replaces the target button element.

## Technical Details

- **API Used**: Chrome Scripting API
- **Permissions**: `scripting`, `storage`, host permissions for all URLs
- **Target**: ChatGPT web interface
- **Method**: Content script DOM replacement with MutationObserver for state persistence

## Disclaimer

This extension is provided for educational and testing purposes only. Circumventing service limitations may violate OpenAI's Terms of Service. Users assume full responsibility for their use of this tool.

## Status

This is a proof of concept and should not be used in production environments.
