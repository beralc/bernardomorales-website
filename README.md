# bernardomorales.com

Personal site of Bernardo Morales: Product Manager, AI in Education, Assessment & Learning Platforms.

Static HTML deployed on Vercel from `master`.

- `index.html`: profile, selected work, experience, credentials, publications, contact.
- `ai-portfolio.html`: English Helper and the interactive teaching resources.
- `calendar/`: the /calendar page (plain CSS).
- `og-image.jpg`: social preview image (1200×630).

Run locally with `python3 -m http.server 8000` and open http://localhost:8000.

## CSS build

Tailwind is compiled to static files instead of using the Tailwind CDN script:

- `assets/css/index.css` ← `tailwind.index.config.js` (index.html)
- `assets/css/ai-portfolio.css` ← `tailwind.portfolio.config.js` (ai-portfolio.html)

After changing Tailwind classes in either page, run:

```sh
npm install
npm run build:css
```

and commit the regenerated files in `assets/css/`.
