# Marco Hanna, portfolio

Personal site of Marco Hanna, AI Engineer in Hildesheim, Germany. It presents my work on RAG and agent systems:
who I am, my path, my tech stack, and the projects I have built, each with its pipeline, its measured numbers and
the conditions they were measured under.

Live: https://mh-portfolio-gamma.vercel.app/

## What is on the page

- **Hero** with a 3D iridescent knot that reacts to the pointer and follows the scroll through the page.
- **Who I am**, a short text and a card with location, degree and languages.
- **My path**, a timeline of work, projects and education, newest first.
- **Tech stack**, grouped as on my resume.
- **Things I've built**: Footnote.ai, ChurnGuard, AnswerGuard and the Gmail job-hunt agent. Each project is a pinned
  scene whose pipeline lights up stage by stage. Hover a stage to see its input, output and measured result.
  Three of them include a demo video.
- **More work**: CELONA CREW, Stepaso.ai and a fraud-detection architecture design on GCP.
- **Contact** with email, LinkedIn, GitHub and resume.

## Stack

- React 18 and Vite 5
- three.js with @react-three/fiber, @react-three/drei and @react-three/postprocessing for the 3D scene
- Framer Motion for scroll-driven and enter animations
- Plain CSS with custom properties, no CSS framework

The 3D scene is loaded as a separate chunk, so text and layout paint first. Device pixel ratio is capped at 1.5,
the scene pauses when the tab is hidden, and `prefers-reduced-motion` switches it to static frames.

## Run it

Requires Node.js 18 or newer.

```bash
npm ci
npm run dev        # http://127.0.0.1:5190
npm run build      # output in dist/
npm run preview    # serves dist/ on http://127.0.0.1:5191
```

## Folder layout

```
index.html            page shell and meta tags
src/
  main.jsx            entry
  App.jsx             navigation, hero, about, path, stack, contact
  Work.jsx            project scenes, pipeline circuit, demo video dialog
  Scene.jsx           the WebGL scene: knot, stars, nebula, light rig
  state.js            scroll and pointer state shared with the scene, knot poses per section
  bits.jsx            count-up numbers, icons, media-query hook
  content.json        all text and numbers shown on the site
  styles.css          design tokens and all styles
public/
  media/              photo, project screenshots and demo videos
  Marco_Hanna_Resume.pdf
  favicon.svg
vercel.json           single-page rewrite for Vercel
```

All copy lives in `src/content.json`. To change a text or a number, edit that file.

## Deployment

The site is deployed on Vercel from this repository. Vercel runs `npm run build` and serves `dist/`.

## Credits

- Fonts: [Unbounded](https://fonts.google.com/specimen/Unbounded), [Onest](https://fonts.google.com/specimen/Onest)
  and [JetBrains Mono](https://www.jetbrains.com/lp/mono/), all under the SIL Open Font License 1.1, self-hosted
  through [Fontsource](https://fontsource.org/).
- 3D: [three.js](https://threejs.org/) and the [pmndrs](https://github.com/pmndrs) libraries.

## License

See [LICENSE](LICENSE).
