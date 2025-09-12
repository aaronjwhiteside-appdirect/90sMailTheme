# Deployment Guide

This guide covers how to deploy and host this Vite + React + TypeScript project for development, staging, and production environments.

## Prerequisites
- Node.js (16.x or later recommended)
- pnpm package manager

## 1. Install Dependencies
```
pnpm install
```

## 2. Build for Production
```
pnpm build
```
This will create a production-ready build in the `dist/` directory.

## 3. Preview Locally
Test the production build locally:
```
pnpm preview
```

## 4. Deploy to a Static Host
Upload contents of the `dist/` folder to your static hosting provider (e.g., Netlify, Vercel, GitHub Pages, Firebase Hosting, S3, etc.).

- For custom domains, configure your hosting provider's DNS settings.
- Set up appropriate redirects for SPA functionality if needed (see provider docs).

## 5. Environment Variables (if any)
If your build or app relies on environment variables, ensure to provide a `.env.production` file or set the appropriate values in your deployment platform.

---

For advanced scenarios (CI/CD, Docker, serverless, etc.), see `docs/ARCHITECTURE.md` or your cloud provider's manuals.
