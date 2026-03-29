# Web-Nexus Deployment Guide

## Quick Deploy to Railway (Easiest Option)

### Step 1: Create GitHub Repository
1. Go to https://github.com and create a new repository
2. Name it `web-nexus` or similar
3. Upload all files from your `c:\Users\pc\Downloads\Web-Nexus` folder to GitHub

### Step 2: Deploy to Railway
1. Go to https://railway.app and sign up/login
2. Click **"New Project"**
3. Click **"Deploy from GitHub repo"**
4. Connect your GitHub account
5. Select your `web-nexus` repository
6. Click **"Deploy"**

Railway will automatically:
- Detect it's a Node.js app
- Install dependencies
- Start the server
- Give you a live URL like: `https://web-nexus-production.up.railway.app`

### Step 3: Access Your Live Website
- Your website is now live for everyone on the internet!
- Share the Railway URL with customers
- The database will persist data between deployments

## Alternative: Deploy to Render

1. Go to https://render.com
2. Sign up and connect your GitHub repo
3. Create a new **Web Service**
4. Set:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Deploy

## Alternative: Deploy to Vercel

1. Go to https://vercel.com
2. Sign up and import your GitHub repo
3. Vercel will auto-detect Node.js
4. Deploy

## Testing Your Live Site

After deployment:
- ✅ Sign up for a new account
- ✅ Log in with your credentials
- ✅ Submit a custom website request
- ✅ Purchase a pre-made website
- ✅ All data is stored in the live database

## Cost

- **Railway**: Free tier includes 512MB RAM, enough for your website
- **Render**: Free tier with some limitations
- **Vercel**: Free tier for static sites, but works for your app too

## Need Help?

If deployment fails, check the build logs in your hosting service dashboard. Common issues:
- Missing dependencies in package.json
- Port not set to `process.env.PORT`
- Database file permissions (Railway handles this automatically)