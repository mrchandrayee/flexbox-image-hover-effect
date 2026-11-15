# Flexbox Image Hover Effect

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/flexbox-image-hover-effect/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive, dependency-free recreation of the image gallery shown in the uploaded screen recording.

## Features
- Four expandable landscape panels: Mountain, Forest, Ocean and Desert
- Flexbox-based width animation on hover
- Smooth image zoom and title reveal
- Tap/click support for touch devices
- Keyboard focus support and accessible pressed states
- Copy CSS snippet button
- Responsive layout for desktop, tablet and mobile
- Reduced-motion support

## Run locally
No installation or build step is required.

```bash
python -m http.server 8000
```

Open http://localhost:8000.

## Files
- `index.html` — gallery markup and image references
- `style.css` — Flexbox layout, transitions, responsive styles
- `script.js` — active panel interaction and copy-to-clipboard

## Image note
The demo loads landscape photographs from Unsplash over the internet. An internet connection is needed for those images to appear. Replace the image URLs in `index.html` with local files if you want a fully offline gallery.

## Extraction note
The screen recording shows the title, gallery behavior, four landscape panels and parts of the HTML/CSS. This project recreates the visible effect and interaction as runnable code; any source not legible in the video has been reconstructed, not represented as a verbatim extraction.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
