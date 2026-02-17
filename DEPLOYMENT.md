# 🚀 DEPLOYMENT GUIDE

## Your calculator is ready to deploy! Here are your options:

---

## ⚡ OPTION 1: Quick Deploy on Render (FREE & EASY - Recommended)

### Step 1: Prepare Your Code
```bash
cd "/Users/macbook/Desktop/tiri brk"
git init
git add .
git commit -m "Initial commit"
```

### Step 2: Push to GitHub
1. Go to [GitHub](https://github.com) and create a new repository (name it "calculator-app")
2. Run these commands:
```bash
git remote add origin https://github.com/YOUR_USERNAME/calculator-app.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy on Render
1. Go to [render.com](https://render.com) and sign up (free)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Fill in:
   - **Name:** calculator-app
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Click **"Advanced"** and add these environment variables:
   ```
   DB_HOST=your_mysql_host (you'll need a MySQL service)
   DB_USER=your_db_user
   DB_PASSWORD=your_db_password
   DB_NAME=calculator_db
   DB_PORT=3306
   PORT=3000
   ```
6. Click **"Create Web Service"**

### Step 4: Add MySQL Database
1. In Render, create a new **MySQL** service
2. Copy the connection details to your web service environment variables
3. Your calculator will be live at: `https://your-app-name.onrender.com/calculator.html`

**Share this link with your friends! 🎉**

---

## 🏠 OPTION 2: Deploy on Your Network (LOCAL - NO COST)

This makes your calculator available to friends on your WiFi.

### Step 1: Find Your Local IP
```bash
# On Mac:
ifconfig | grep "inet " | grep -v 127.0.0.1

# You'll see something like: 192.168.1.5
```

### Step 2: Start the Server
```bash
cd "/Users/macbook/Desktop/tiri brk"
npm start
```

### Step 3: Share with Friends
Send them this link (replace with YOUR IP):
```
http://192.168.1.5:3000/calculator.html
```

**⚠️ Important:**
- Keep your computer running
- Friends must be on the same WiFi
- Your computer's firewall must allow connections

---

## 🌐 OPTION 3: Deploy on Railway (FREE)

### Step 1: Prepare Git (same as Option 1)
```bash
cd "/Users/macbook/Desktop/tiri brk"
git init
git add .
git commit -m "Initial commit"
```

### Step 2: Push to GitHub (same as Option 1)

### Step 3: Deploy on Railway
1. Go to [railway.app](https://railway.app) and sign up with GitHub
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select your calculator-app repository
4. Railway will auto-detect Node.js and deploy!
5. Click **"Add MySQL"** to add a database
6. Environment variables are auto-configured!

Your app will be at: `https://your-app.up.railway.app/calculator.html`

---

## 📱 OPTION 4: Expose Your Mac to Internet (Using ngrok)

Quick way to share without cloud deployment:

### Step 1: Install ngrok
```bash
brew install ngrok
```

### Step 2: Start Your Server
```bash
npm start
```

### Step 3: Expose to Internet (in a new terminal)
```bash
ngrok http 3000
```

### Step 4: Share the Link
ngrok will give you a URL like: `https://abc123.ngrok.io`
Share: `https://abc123.ngrok.io/calculator.html`

**⚠️ Note:** Free ngrok links change every time you restart!

---

## 🔧 What I Already Did For You:

✅ Updated calculator.js to work with any domain  
✅ Added `.gitignore` file  
✅ Configured package.json for deployment  
✅ Set up proper Node.js version requirements  

---

## 🎯 Recommended Path:

**For beginners:** Use **OPTION 1 (Render)** - it's free and permanent!  
**For quick testing:** Use **OPTION 2 (Local Network)** or **OPTION 4 (ngrok)**  
**For developers:** Use **OPTION 3 (Railway)** - easiest database setup!

---

## 💡 Tips:

- All options need a MySQL database (except local if you already have MySQL)
- Render and Railway offer free MySQL databases
- Your `.env` file stays local (it's in `.gitignore`)
- The calculator works offline if database is unavailable

---

## 🆘 Need Help?

If you get stuck, let me know which option you chose!
