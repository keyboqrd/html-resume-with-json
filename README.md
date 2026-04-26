# html-resume-with-json

A dynamic HTML resume generated from a JSON data file.

## Usage

Open `html/resume.html` directly in a browser, or serve the `html/` directory via any static hosting.

## Switching JSON Data

Use the `?` query parameter to load different JSON files. Defaults to `resume.json`.

```
html/resume.html                        → resume.json
html/resume.html?resume.json            → resume.json
```

Works on any static hosting — no server-side routing required.

## Customization

Edit `html/resume.json` for content, `html/style.css` for styling.