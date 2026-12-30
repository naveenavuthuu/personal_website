# Personal website

A static website for a DevOps and site reliability engineer. Astro builds it, and GitHub Pages hosts it.

## Run the site locally

Node.js 22.23.4 or later is necessary. The `.nvmrc` file selects version 24.

```sh
npm install
npm run dev
```

Then open <http://localhost:4321>.

## Change the content

All personal content is in `src/data/profile.ts`.

- To hide a link, set its value to `''`.
- To add a resume, put the PDF in `public/`. Then set `resume` to its file name. The PDF is then public, with all the contact details in it.
- To mark text that is not final, put it in `[square brackets]`.

While text in square brackets remains, the site shows a draft notice and asks search engines not to index it.

## Deploy to GitHub Pages

1. Create a GitHub repository. For the URL `https://<username>.github.io`, name it `<username>.github.io`.
2. In the repository, open **Settings > Pages**. Set **Source** to **GitHub Actions**.
3. Push the project to the `main` branch, with `package-lock.json`.

Each push to `main` then deploys the site. `astro.config.mjs` calculates the URL from the repository name.

For a custom domain, set `site` in `astro.config.mjs` to the domain and remove `base`. Then set the domain in **Settings > Pages**.
