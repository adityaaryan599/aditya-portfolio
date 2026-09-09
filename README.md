# Aditya Prasad — Digital Universe Portfolio

A local, ready-to-open Next.js + TypeScript portfolio recreated from the supplied Emergent preview and screenshot, with a Meta-inspired dark visual system, glassmorphism, responsive layout, Framer Motion animations, and a lightweight Three.js/R3F AI-universe hero scene.

## Run in VS Code

1. Extract the ZIP.
2. Open the extracted folder in VS Code.
3. Open the integrated terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open `http://localhost:3000`.

## Production test

```bash
npm run build
npm start
```

## Personalize

Edit `src/data/site.ts` to change your name, links, skills, education, and project data.

Replace `public/aditya.png` with your original high-resolution profile photo for the best visual quality. The included image is a cropped version from the screenshot supplied in the conversation so the project runs immediately.

Add your real LinkedIn/GitHub/Instagram URLs in `src/data/site.ts`.

## Notes

- The visual style intentionally follows the supplied screenshot: dark navy space background, blue-purple gradient type, rounded glass navigation, connected-network hero, code/status cards, and editorial section numbering.
- The 3D scene is original and uses Three.js/React Three Fiber; it is not a copy of Meta's website or assets.
- Heavy effects are reduced on smaller screens to keep interactions responsive.
