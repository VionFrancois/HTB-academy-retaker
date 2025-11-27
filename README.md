# HTB Academy Retake Extension

This Firefox extension allows you to **re-attempt HTB Academy challenges locally** by:

- Resetting input fields for flags
- Re-enabling submit buttons
- Simulating flag submission locally
- Showing a local popup for correct/incorrect flags

## Installation (for development)

1. Open Firefox and navigate to `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on**
3. Select the `manifest.json` file from this repository
4. Navigate to HTB Academy and use the **Retake Mode** button to enable retake

## Notes

- This extension is purely client-side.
- The original flags are stored locally in your browser session only.
