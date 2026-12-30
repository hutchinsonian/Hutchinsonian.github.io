# Jiahui Zhang — Academic Homepage

An academic homepage with a compact, white-background layout matching the
visual style of https://fleurrr.github.io/. The local redesign includes a
profile, OpenHumaniom technical report, publication teasers, and internships.

## Local development

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Edit your information

The homepage content lives in `app/page.tsx`. Replace the placeholder biography,
email, profile links, publications, and notes there. Global visual styles live
in `app/globals.css`.

Replace `public/jiahui-zhang.webp` if you want to use a different portrait.

## Deploy to GitHub Pages

1. Create a GitHub repository named `YOUR_USERNAME.github.io`.
2. Push this project to its `main` branch.
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment**, select **GitHub Actions**.

The included workflow builds and publishes the static site automatically on
every push to `main`.

## Publications and local preview

Publication metadata and ordering live in `app/page.tsx`. Each desktop entry
shows a static teaser, title, authors, venue, resource links, and keywords.
The eight existing papers retain their metadata. Experience follows publications.

To preview changes locally after `npm test`, serve the exported site with:

```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory out
```

Open http://127.0.0.1:8765/. The production site updates only after a push to
`main` triggers the GitHub Pages workflow.

Lato font files are bundled in `public/fonts/` under the SIL Open Font License
(see `public/fonts/OFL.txt`). OpenHumaniom demonstration images and videos in
`public/openhumaniom/` come from the shared project's presentation on the
reference homepage. The four thumbnails open an accessible video dialog;
videos load only after a click and stop when the dialog closes. The bundled
videos contain only the video track. Dialog behavior lives in `app/demo-gallery.tsx`.
