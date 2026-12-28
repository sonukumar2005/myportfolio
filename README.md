# Sonu Kumar – Portfolio

Next.js portfolio with an interactive 3D keyboard.
Based on [3d-portfolio](https://github.com/Naresh-Khatri/3d-portfolio) by Naresh Khatri (MIT, see LICENSE).

## Run it
Needs Node.js 20.9 or newer.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static site in ./out

## Deploy on Vercel
Push this folder to a GitHub repository, then import it at vercel.com/new. No environment variables are needed.
Afterwards set `site` in `src/data/config.ts` to your real address.

## Where to edit
| What | File |
|---|---|
| Name, tagline, email, links | `src/data/config.ts` |
| Skills (keyboard keys) | `src/data/constants.ts` |
| Projects | `src/data/projects.tsx` |
| Education, certificates, achievements | `src/data/resume.ts` |
| Resume PDF | `public/Sonu_Kumar_Resume.pdf` |
| Project card images | `public/assets/projects/` |
