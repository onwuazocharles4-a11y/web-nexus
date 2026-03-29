# Web-Nexus

A professional website for Web-Nexus, a web development service offering custom website creation and pre-made website templates.

## Features

- **Logo**: Green globe with capital N
- **Home Page**: Welcome section with call-to-action
- **Services**:
  - Custom website requests (4-day delivery)
  - Pre-made websites with pricing
- **Login/Sign Up**: User authentication forms
- **Contact**: Contact form
- **Responsive Design**: Works on all devices

## Local Development

### Prerequisites
- Node.js (download from https://nodejs.org/)

### Installation
```bash
cd c:\Users\pc\Downloads\Web-Nexus
npm install
```

### Running Locally
```bash
npm start
```
- Access on your computer: `http://localhost:3000`
- Access from phone (same network): `http://YOUR_LOCAL_IP:3000`

## Deployment (Public Access)

### Option 1: Railway (Recommended - Free)
1. Go to https://railway.app and sign up
2. Click "New Project" → "Deploy from GitHub repo"
3. Connect your GitHub account and select this repository
4. Railway will automatically detect Node.js and deploy
5. Your site will be live at: `https://your-project-name.up.railway.app`

### Option 2: Render (Free)
1. Go to https://render.com and sign up
2. Click "New +" → "Web Service"
3. Connect your GitHub repo
4. Set build command: `npm install`
5. Set start command: `npm start`
6. Deploy - your site gets a URL like: `https://web-nexus.onrender.com`

### Option 3: Vercel (Free)
1. Go to https://vercel.com and sign up
2. Click "New Project"
3. Import your GitHub repo
4. Vercel will auto-detect Node.js
5. Deploy - your site gets a URL like: `https://web-nexus.vercel.app`

### Option 4: Heroku (Free Tier)
1. Install Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli
2. Login: `heroku login`
3. Create app: `heroku create web-nexus-yourname`
4. Deploy: `git push heroku main`
5. Your site will be live at the Heroku URL

## Demo Functionality

- Forms submit with alerts (no real backend)
- Custom requests log to console and show success message
- Buy buttons show purchase confirmation
- Login/Sign Up are simulated

## File Structure

- `index.html`: Main HTML file
- `style.css`: Styling
- `script.js`: JavaScript functionality
- `server.js`: Backend API
- `package.json`: Dependencies
- `Procfile`: Heroku deployment

## Browser Compatibility

Works in all modern browsers that support ES6 JavaScript.

## Future Enhancements

- Real backend for user authentication
- Payment integration for purchases
- Email notifications for custom requests
- Admin panel for managing orders