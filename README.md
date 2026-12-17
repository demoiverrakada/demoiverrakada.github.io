# Personal website

A plain, dependency-free personal site for Umang Agarwal: static HTML with one shared stylesheet, no frameworks or web fonts.

## Preview locally

From this directory:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Structure

- `index.html`: the homepage (intro, projects, experience, contact)
- `writing/`: the Writing page and the template for new posts
- `assets/site.css`, `assets/theme.js`: shared styles and the theme switcher
- `assets/Umang_Agarwal_CV.pdf`: CV (no phone number)
- `assets/umang.jpg`: profile photo
- `assets/grokking_curve.png`: figure for the grokking reproduction
- `404.html`: shown for any other path, links back to the homepage

## Deployment

The site is plain HTML/CSS and can be deployed to GitHub Pages, Cloudflare Pages, Netlify, Vercel, or any static web server.
