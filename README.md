# Shinji Kato — Full-Stack Developer Portfolio

A responsive portfolio built with Next.js, React, TypeScript, and custom CSS. Includes an editorial dark visual system, project showcase, skills, process, and a server-side contact endpoint.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Before publishing
- Replace the sample project cards in `app/page.tsx` with Shinji's verified projects, responsibilities, links, and measurable results.
- Add the correct professional social profile URLs and contact details.
- Update `metadataBase` in `app/layout.tsx` to the deployed domain.
- Configure a verified sender domain with Resend and set the environment variables below.

## Contact form configuration
Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `CONTACT_TO`, and `CONTACT_FROM`. The API key is server-side only; never expose it using a `NEXT_PUBLIC_` variable. Add rate limiting and bot protection before production use.

## Deploy
Deploy to Vercel or another Node.js-compatible host and add the environment variables in the hosting dashboard.
