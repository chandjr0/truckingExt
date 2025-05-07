# FMCSA Number Incrementer Chrome Extension

A Chrome Extension that adds a "Next" button to the FMCSA website to increment the number in the input field.

## Installation

1. Download or clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked" and select the directory containing the extension files

## Usage

1. Visit https://safer.fmcsa.dot.gov/
2. A green "Next" button will appear in the bottom right corner of the page
3. Click the "Next" button to increment the number in the input field with ID "4"

## Features

- Automatically injects a "Next" button on the FMCSA website
- Increments the number in the specified input field by 1
- Clean and modern UI with hover effects
- Fixed position button for easy access

## Files

- `manifest.json`: Extension configuration
- `content.js`: Content script for DOM manipulation
- `styles.css`: Styling for the Next button
- `icon48.png` and `icon128.png`: Extension icons (not included, you'll need to add these) 