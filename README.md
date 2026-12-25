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
- The contact form works again. It opens the visitor's mail app with the message filled in, so no EmailJS keys are needed. Before, the fields were commented out and the page said "FORM coming soon!".
- The hero copy now says what the site is in 2026, and the hero image is requested at a web-friendly size instead of full resolution.
- `homepage` in `package.json` points at the GitHub Pages URL, so `npm run build` produces correct asset paths.
- A workflow builds the site and publishes it to `gh-pages` on every push to `master`. Direct links such as `/portfolio` work on Pages through a `404.html` copy of the app shell.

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
