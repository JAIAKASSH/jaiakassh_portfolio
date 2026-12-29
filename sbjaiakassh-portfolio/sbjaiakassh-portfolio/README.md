# S.B.Jaiakassh — Portfolio

## Run locally
    python3 -m http.server 8000
Open http://localhost:8000

## Before you publish
1. Add your LinkedIn and GitHub URLs: search for `href="#"` in index.html (the Contact section).
2. Review the project descriptions. They're written from your resume's titles, so add a sentence or two of detail and links to live demos or repos where you have them.
3. Add dates to the Hackathon, Paper Presentation and Startup items. The resume gives none, so they are labelled "Achievement" for now.

## Structure
- index.html: all sections
- css/style.css: design (sand hero, dark sections, sand accent)
- js/main.js: nav, mobile menu, reveal animations
- js/gaze.js: cursor-following video in the hero (same controller as before)
- assets/: gaze video and poster

## Deploy
Static host: Netlify (drop the folder), GitHub Pages, Vercel or Cloudflare Pages. Keep the folder structure as it is, and make sure the host supports range requests so the hero video can seek.
