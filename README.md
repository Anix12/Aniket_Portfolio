# Aniket Adhav – portfolio

Personal portfolio of Aniket Adhav, software engineer at LeadsZone.

Live: https://portfolio-aniket-gamma.vercel.app/

## Stack
React 18 + Vite, plain CSS (no UI framework), EmailJS for the contact form (loaded only when a message is sent). Deployed on Vercel.

## Edit the content
All text (experience, projects, skills, education, links) is in `src/data.js`. Put your photo at `public/profile.jpg` and your resume at `public/resume.pdf`.

## Run locally
```bash
git clone https://github.com/Anix12/Aniket_Portfolio.git
cd Aniket_Portfolio
npm install
npm run dev
```

## Contact form
Set these in Vercel (Project → Settings → Environment Variables) and in a local `.env`:
`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`.
