# Vercel Deployment Guide

This project is configured for Vercel deployment as a monorepo with both frontend and backend.

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **PostgreSQL Database**: You need a PostgreSQL database (recommended: Supabase, Neon, or Vercel Postgres)
3. **GitHub Repository**: Push your code to GitHub and connect it to Vercel

## Environment Variables

Add these environment variables in your Vercel project settings:

### Required Variables

- `DATABASE_URL` - Your PostgreSQL connection string
  - Format: `postgresql://user:password@host:port/database`
  - Example: `postgresql://postgres:password@ep-cool-forest-123456.us-east-1.aws.neon.tech/neondb`

### Optional Variables

- `PORT` - API server port (default: 3003)
- `BASE_PATH` - Frontend base path (default: `/`)

## Deployment Steps

### 1. Connect to Vercel

```bash
# Install Vercel CLI (optional)
npm i -g vercel

# Login to Vercel
vercel login
```

### 2. Deploy Project

```bash
# Deploy from root directory
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### 3. Configure Environment Variables

In Vercel dashboard:
1. Go to Project Settings → Environment Variables
2. Add the required environment variables listed above
3. Redeploy after adding variables

## Project Structure

```
Dental-Shine/
├── api/                    # Vercel serverless functions
│   └── index.ts           # API server entry point
├── artifacts/
│   ├── dental-clinic/     # Frontend (React + Vite)
│   └── api-server/        # Backend (Express)
├── vercel.json            # Vercel configuration
└── .vercelignore          # Files to ignore during deployment
```

## API Routes

The API is deployed as serverless functions under `/api`:

- Health check: `https://your-domain.vercel.app/api/healthz`
- Other routes: `https://your-domain.vercel.app/api/...`

## Database Setup

### Using Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings → Database
3. Copy the connection string
4. Add it as `DATABASE_URL` in Vercel

### Using Neon

1. Create a new project at [neon.tech](https://neon.tech)
2. Copy the connection string
3. Add it as `DATABASE_URL` in Vercel

### Using Vercel Postgres

1. In Vercel dashboard, go to Storage
2. Create a new Postgres database
3. The connection string is automatically added to your environment variables

## Running Database Migrations

After deployment, you may need to run database migrations:

```bash
# From the project root
cd lib/db
pnpm drizzle-kit push
```

Or use the Vercel CLI to run commands in the production environment.

## Troubleshooting

### Build Errors

- Ensure all dependencies are installed with `pnpm install --ignore-scripts`
- Check that the build command in `vercel.json` matches your local setup

### API Not Working

- Verify `DATABASE_URL` is set correctly
- Check Vercel function logs for errors
- Ensure the API server exports the app correctly

### Database Connection Issues

- Verify your database allows connections from Vercel's IP addresses
- Check that the connection string format is correct
- Ensure the database is running and accessible

## Local Development

To run the project locally (same as Vercel):

```bash
# Install dependencies
pnpm install --ignore-scripts

# Start API server
cd artifacts/api-server
pnpm dev

# Start frontend (in another terminal)
cd artifacts/dental-clinic
pnpm dev
```

## Support

For issues specific to Vercel deployment, check:
- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Community](https://vercel.com/community)
