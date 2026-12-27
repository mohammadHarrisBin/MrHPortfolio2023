# MrH Portfolio

![MrH Portfolio banner](docs/banner.png)

Personal portfolio site for Mohammad Harris: home intro, about, projects and contact, with a light / dark theme toggle and an animated cursor.

Live: https://mohammadharrisbin.github.io/MrHPortfolio2023/

## Screenshots

![Home page](docs/screenshots/01-home.jpg)

![Project cards](docs/screenshots/02-portfolio.jpg)

![Contact page](docs/screenshots/03-contact.jpg)

## What changed

- The project page is now a card grid. Each of the 7 cards uses a real screenshot and opens the live app. Dead links (the old LinkedIn and Outlook clones) are gone.
- Links now go to live sites only: the Bose card opens the GitHub Pages copy, and the Akira card opens its repo (the old Vercel copy showed a stale starter page).
- Pages use hash URLs (`/#/about`, `/#/portfolio`, `/#/contact`), so every page returns 200 on GitHub Pages and the console has no 404 errors.
- The contact form works again. It opens the visitor's mail app with the message filled in, so no EmailJS keys are needed. Before, the fields were commented out and the page said "FORM coming soon!".
- The hero copy now says what the site is in 2026, and the hero image is requested at a web-friendly size instead of full resolution.
- `homepage` in `package.json` points at the GitHub Pages URL, so `npm run build` produces correct asset paths.
- The menu footer now lists only real profiles (GitHub, LinkedIn). The old Facebook and Twitter links pointed at `undefined`.
- A workflow builds the site and publishes it to `gh-pages` on every push to `master`.

## Run locally

```bash
npm install
npm start
```

Open http://localhost:3000. `npm run build` makes a production build in `build/`.

## Stack

React 18, Bootstrap 5, React Router 6, react-icons. Deployed on GitHub Pages.

## License

MIT
