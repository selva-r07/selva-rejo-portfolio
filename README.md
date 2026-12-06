# Selva Rejo — Personal Portfolio

A responsive Next.js + TypeScript portfolio with a navy, gold, and white visual identity. The primary focus is Data Science, Python, and Data Analytics, with Full Stack Development as an additional strength.

## Requirements

- Node.js 20.9 or newer
- npm
- Git (optional, for GitHub and Vercel deployment)

## Run locally

Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production verification

```bash
npx tsc --noEmit
npm run build
```

The `npm run lint` script is included for convenience; with newer Next.js versions, use the ESLint CLI if the framework command is unavailable:

```bash
npx eslint .
```

## Personalise before publishing

Edit `data/portfolio.ts`. It centralises:
- Name and professional introduction
- Education and experience
- Skills
- Social links
- Projects
- Resume availability
- Contact email

### Resume

1. Place your current PDF at `public/resume.pdf`.
2. In `data/portfolio.ts`, change `resume.available` from `false` to `true`.
3. Rebuild and redeploy.

### Contact email

Add your real email address to `contactEmail` in `data/portfolio.ts`. The email link appears automatically. This starter intentionally does not pretend to provide a backend contact form.

### Project accuracy

The featured project page includes a note asking you to verify implementation details against your repository before treating the feature list as a final technical case study. Add real screenshots only after capturing them from your running application. Do not use the illustrative dashboard preview as a screenshot of the actual product.

## Deploy free on Vercel

1. Create a GitHub repository, for example `selva-rejo-portfolio`.
2. Push this project to GitHub:

```bash
git init
git add .
git commit -m "Build personal portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/selva-rejo-portfolio.git
git push -u origin main
```

3. Sign in at https://vercel.com using GitHub.
4. Select **Add New → Project** and import the repository.
5. Keep the detected Next.js settings and select **Deploy**.
6. Vercel will provide a public `*.vercel.app` URL.
7. Future pushes to `main` trigger new deployments automatically.

No environment variables are required for the current version.

## Before sharing with recruiters

- Add the real PDF resume.
- Add your contact email.
- Review the internship description and project feature list for accuracy.
- Add genuine project screenshots.
- Confirm the live project URL only if the deployment is accessible.
- Check the deployed site on a phone.
