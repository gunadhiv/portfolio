# Editing the portfolio content

The main content file is [`src/data/portfolioData.js`](src/data/portfolioData.js). It is a plain-text JavaScript file and can be opened in VS Code, Cursor, TextEdit, or another code editor.

## Open it in VS Code

1. Open VS Code.
2. Choose **File → Open Folder**.
3. Select `Portfolio Site`.
4. In the left sidebar, open `src`, then `data`, then `portfolioData.js`.

If the `code` terminal command is installed, you can also run:

```bash
code "/Users/vivi/Documents/ChatGPT/Portfolio Site/src/data/portfolioData.js"
```

## What to edit

- `portfolio.profile`: name, availability, email, and social links.
- `portfolio.about`: biography, skills, interests, and Letterboxd.
- `projects`: titles, summaries, metrics, methods, findings, images, and links.

Each project is one object inside the `projects` list. Keep commas and quotation marks in place.

```js
{
  "id": "example-project",
  "title": "Example Project",
  "summary": "One concise sentence.",
  "image": "/projects/example.jpg",
  "impact": [
    { "value": "100", "label": "people reached", "type": "observed" }
  ]
}
```

Metric types are:

- `observed`: measured real-world or post-launch result.
- `model`: analytical, modeled, simulated, or scored output.
- `scope`: sample size, coverage, breadth, or quantity of work.

## Project images and downloads

- Put project images in `public/projects`.
- Put reports, decks, and notebooks in `public/documents`.
- A file at `public/projects/example.jpg` is referenced as `/projects/example.jpg`.
- Filenames are case-sensitive when the site is deployed.

After saving, refresh the local site. If the development server is running, changes normally appear automatically.
