# Vercel Root Directory Compatibility Shim

The production Vercel project (`berjaya-company-profile`) was originally created with **Root Directory** set to `exports/berjaya-company-profile`.

This directory delegates installation, Vite/Nitro SSR + static build, and database migration (`npm run db:migrate`) to the repository root (`../..`) and mirrors the resulting Build Output API v3 bundle (`.vercel/output`) into `./.vercel/output` so deployments succeed automatically whether Vercel's **Root Directory** is set to `exports/berjaya-company-profile` or `./`.
