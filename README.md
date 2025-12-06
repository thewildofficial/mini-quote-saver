# Mini Quote Saver

A pure HTML/CSS/JS demo that lets you save short quotes locally. Quotes persist via `localStorage`, and you can add, delete, or clear them without any backend.

## Features
- Add a quote through the form (Enter or button).
- Rendered list updates instantly.
- Delete individual quotes or clear all.
- Persists across refreshes using `localStorage` + JSON.
- Responsive layout for mobile and desktop.

## How to Run
1. Open `index.html` in any modern browser (no build step needed).
2. Type a quote and press Add.
3. Refresh to confirm it persists; delete or clear as needed.

## Files
- `index.html` — markup and structure.
- `styles.css` — styling and layout.
- `script.js` — localStorage + CRUD logic.

## Notes on Storage
- Quotes live in your browser only; clearing site data removes them.
- Entries are stored under the key `miniQuoteSaver:quotes`.
