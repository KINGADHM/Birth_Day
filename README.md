# Birthday Greeting Card

An Arabic, right-to-left birthday greeting page built with HTML, CSS, and vanilla JavaScript. The page includes an animated cake, floating stars and hearts, a greeting message, background music controls, and a confetti effect.

## Preview

Open `index.html` in a modern browser, or deploy the repository as a static website with GitHub Pages.

## Features

- Arabic interface with RTL layout.
- Responsive layout for desktop and mobile screens.
- Animated cake layers, candle, stars, and floating hearts.
- Greeting message with a timed reveal.
- Background music play/pause control.
- Replay control for the main animations.

## Tech Stack

- HTML5
- CSS3 (animations, gradients, responsive media queries)
- Vanilla JavaScript
- External assets: Google Fonts, Font Awesome, and hosted audio files.

## Project Structure

```text
Birth_Day/
├── index.html
├── css/
│   └── Style.css
├── Script/
│   └── Script.js
├── docs/
│   └── PROJECT_OVERVIEW.md
└── README.md
```

## Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/KINGADHM/Birth_Day.git
   ```
2. Open the project folder.
3. Open `index.html` in your browser.

No build step or package installation is currently required.

## Notes

- The confetti library include in `index.html` is currently commented out, while the JavaScript calls `confetti()`. The confetti effect therefore needs that dependency to be enabled or replaced before it can work reliably.
- Music and sound effects are loaded from external URLs and require an internet connection.
- This repository currently represents a small front-end project, not a production-ready application.

## Roadmap

- [ ] Restore or replace the confetti dependency.
- [ ] Add a clear setup and deployment guide.
- [ ] Test the page across current mobile and desktop browsers.
- [ ] Review external asset licensing and availability.
- [ ] Improve accessibility, including reduced-motion support.

## Author

**KINGADHM** — [GitHub Profile](https://github.com/KINGADHM)

---

*This project is maintained as part of a personal software development portfolio.*
