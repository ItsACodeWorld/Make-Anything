# Make Anything

AI Hardware Design Tool - Inspired by blueprint.io

Describe your hardware idea and get a complete design package: Bill of Materials, Wiring Diagrams, Mechanical/CAD suggestions, and Assembly Instructions.

## Features
- Natural language prompt to hardware design
- Community projects gallery
- Detailed project views with tabs for Info, BOM, Wiring, Mech, Instructions
- Keyword-aware generation (e.g. drone, robot)
- Easy to extend with real AI (OpenAI, Claude, etc.)

## Run Locally

1. Clone the repo:
   ```bash
   git clone https://github.com/ItsACodeWorld/Make-Anything.git
   cd Make-Anything
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open http://localhost:5173 in your browser.

## Edit in VS Code
Open the folder in VS Code and start editing `src/App.tsx` and other files.

## Deploy Live
- Push to GitHub and connect to Vercel/Netlify for free hosting.
- Or use GitHub Codespaces / StackBlitz to run instantly.

## Next Steps
- Integrate real LLM API for dynamic generation
- Add image upload for sketch input
- Implement actual CAD generation (e.g. via Three.js or external API)
- Add user accounts and project saving
- Improve wiring visualization with SVG or libraries like React Flow

Enjoy building!
