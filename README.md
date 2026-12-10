# Mgbeahurike Daniel Portfolio

A static portfolio site in plain HTML, CSS and JavaScript. It needs no install and no build step.

## View it
Double-click `index.html`, or in VS Code right-click it and choose **Open with Live Server**.

## Update content
**Edit only `js/data.js`.** The page builds itself from that file.

| To add…        | Do this in `js/data.js`                                          |
|----------------|------------------------------------------------------------------|
| A project      | Copy a project `{ ... }` block inside the right track and edit it |
| A new track    | Copy a whole track block. It gets its own card stack automatically |
| A job          | Add an entry at the top of `experience`                           |
| A certificate  | Add `{ title, org, year, url }` to `certifications`              |
| Photo / CV     | Put the file in `assets/` and set `profile.photo` / `profile.cv` |
| Project image  | Put a screenshot in `assets/` and set that project's `image`     |

The counts in the About section (projects, tracks, tools) update on their own.

## Files
- `index.html`: page skeleton
- `css/style.css`: all styling (theme colours are at the top)
- `js/data.js`: **your content**
- `js/main.js`: builds the page, runs the card stacks and the moving background
- `assets/`: your photo, CV and project screenshots

## Publish free
Push this folder to a GitHub repo, then go to **Settings → Pages → Deploy from branch (main)**.
