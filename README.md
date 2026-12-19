# Premium Developer Profile

**AveFold Software Engineer Assignment**

A responsive personal developer profile card for Anselme HOUNSOUNON. The project recreates a polished profile interface with a portrait, technical skills, contact details, and accessible theme and email controls.

## Overview

This lightweight static webpage presents a concise professional profile. It is built with standard browser technologies and runs without a framework, backend, or package installation.

## Features

- Responsive profile card with portrait, professional role, short introduction, and JavaScript, Python, and Node.js skills.
- Light and dark theme toggle. The first visit follows the system preference; later visits restore the selected theme from `localStorage`.
- Copy Email button copies `ahounsounon@gmail.com` and displays temporary success or error feedback.
- Subtle theme and control transitions, plus a brief feedback animation. Reduced-motion preferences are respected.
- Semantic content, keyboard-operable buttons and links, visible focus styles, and live status feedback.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

## Project Structure

```text
anselme-developer-profile/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── profile.png
    └── design-reference.png
```

## Run Locally

No build step or dependencies are required. Open `index.html` in a browser, or serve the directory locally:

```bash
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Deployment

The project is a static site and is compatible with GitHub Pages. Push the project files to a GitHub repository, then enable Pages in the repository settings and select the branch and root folder containing `index.html`. The relative asset and stylesheet paths work when the site is hosted from the repository root.

## Author

**Anselme HOUNSOUNON**  
Full-Stack Web & Mobile Developer  
[ahounsounon@gmail.com](mailto:ahounsounon@gmail.com)
