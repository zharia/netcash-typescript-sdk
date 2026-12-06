# Netcash SDK documentation site

Astro static site for the Netcash TypeScript SDK, deployed to GitHub Pages from the `development` branch.

## Local development

```sh
cd site
npm install
npm run dev
npm run build
npm run preview
```

## Deployment

The repository workflow `.github/workflows/pages.yml` builds `site/` and deploys `site/dist` using GitHub Pages Actions. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source.

The site is configured for the project URL `https://zharia.github.io/netcash-typescript-sdk/`.

## API laboratory safety model

The lab performs local deterministic construction/parsing only. It does not make network requests, submit hosted forms, persist credentials or claim provider sandbox interoperability. Checkout credential fields are redacted in output by default. Do not enter production secrets.
