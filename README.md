# Velanube website

A static site, served by Vercel from `public/`. There is no build step on Vercel.

- `src/` is what you edit: `index.html` (page and styles), `scene.js` (opening animation), `404.html`.
- `public/` and `vercel.json` are generated. Rebuild them after each edit:

```bash
python3 src/prepare_launch.py --email hello@example.com --phone "+52 ..." --city "City, Mexico" --domain example.mx
```

Every option is optional. Details still marked `class="todo"` in `src/index.html` are left out of the public page. Without `--email` there is no contact form. Pass `--domain` only once the domain is registered.

To preview: `python3 -m http.server -d public` and open http://localhost:8000.

Third-party files: GSAP (its own standard licence), Figtree font (SIL OFL), Lucide icons (ISC).
