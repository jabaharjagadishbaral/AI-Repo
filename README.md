# Superhumanly AI — React frontend

A responsive React + Vite frontend concept for the Superhumanly AI video-generation studio. The original uploaded logo is included at `public/superhumanly-logo.jpg`.

## Run locally

1. Install Node.js (18+ recommended).
2. Open this folder in a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite.

## Build

```bash
npm run build
```

## Included UI

- Responsive navigation and workspace shell
- Text-to-video and image-to-video creation modes
- Prompt editor, image upload preview, aspect ratio, duration and quality controls
- Demo generation interaction and recent creation list
- Inspiration cards that populate example prompts
- Original Superhumanly AI logo

## Important integration note

This is a frontend starter. The Generate action is currently a UI demonstration; it does not create a real video. Connect it to your team's generation API and replace the demo handler in `src/main.jsx` with the actual request, job polling, and result handling. Authentication, billing, persistence, and backend-powered project history are not connected.
