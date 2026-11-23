# Avani Studio Productions — Deployment Guide
**Project Location:** `D:\ASP web`  
**Stack:** React 19, Vite 8, Tailwind CSS v4, Three.js WebGL, Lucide Icons  

---

## 1. Local Development & Preview

To run the interactive website on your computer:

```bash
cd "D:\ASP web"

# Start Vite live development server:
npm run dev

# Open http://localhost:5173 in your browser
```

To build and preview the production bundle locally:
```bash
npm run build
npm run preview
# Open http://localhost:4173
```

---

## 2. Free Hosting Option 1: Vercel (Recommended - Fastest & Zero Config)

Vercel provides free, high-performance global CDN hosting with automatic SSL certificates. The `vercel.json` configuration is already pre-packaged in this project.

### Method A: Via Command Line (Vercel CLI)
1. In your terminal, run:
   ```bash
   cd "D:\ASP web"
   vercel
   ```
2. Follow the 3 quick prompts:
   - *Set up and deploy?* Press **Y**
   - *Which scope?* Select your personal account
   - *Link to existing project?* Press **N**
   - *Project name?* Press Enter (defaults to `asp-web`)
3. Deploy to production:
   ```bash
   vercel --prod
   ```
   *Your site will be live immediately on a free `*.vercel.app` URL with free HTTPS.*

### Method B: Via GitHub (Continuous Deployment)
1. Initialize git and push to a new GitHub repository:
   ```bash
   cd "D:\ASP web"
   git init
   git add .
   git commit -m "Initial commit: Avani Studio interactive 3D website"
   # Push to github.com/<your-username>/asp-web
   ```
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Select your GitHub repository — Vercel detects Vite automatically and deploys upon every push.

---

## 3. Free Hosting Option 2: Firebase Hosting (Google Cloud)

Firebase Hosting provides global SSD-backed CDN with custom domains and SSL on the Spark (Free) plan. The `firebase.json` configuration is already configured.

1. Log in to Firebase:
   ```bash
   firebase login
   ```
   *(A browser window will open for you to sign in with your Google account).*

2. Initialize your Firebase project:
   ```bash
   cd "D:\ASP web"
   firebase init hosting
   ```
   - Select **Use an existing project** (or create a new project in the [Firebase Console](https://console.firebase.google.com/)).
   - Public directory: Type **`dist`** (already built).
   - Configure as single-page app (SPA): Select **Yes (Y)**.
   - Set up automatic builds with GitHub? Select **No (N)** (or Yes if desired).
   - Overwrite `dist/index.html`? Select **No (N)**.

3. Deploy to Firebase Hosting:
   ```bash
   npm run build
   firebase deploy --only hosting
   ```
   *Your site will be live at `https://<your-project-id>.web.app` and `https://<your-project-id>.firebaseapp.com`.*

---

## 4. Connecting Your Custom Domain (e.g. `avanistudios.com`)

Whether you choose Vercel or Firebase, connecting your own `.com` or `.in` domain is 100% free:
1. In Vercel: Project Settings &rarr; **Domains** &rarr; Add your domain (e.g. `avanistudios.com`).
2. Add the two DNS records (CNAME and A record) at your domain registrar (GoDaddy, Namecheap, Google Domains).
3. SSL certificate will automatically be issued within 10 minutes.
