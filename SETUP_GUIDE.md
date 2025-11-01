# 🚀 Quick Setup Guide

Follow these steps to get your Course LMS up and running in minutes!

## Prerequisites Check ✅

Before starting, make sure you have:
- [ ] Node.js 18 or higher installed (`node --version`)
- [ ] npm or yarn installed (`npm --version`)
- [ ] A code editor (VS Code recommended)
- [ ] A web browser

## Step-by-Step Installation

### Step 1: Backend Setup (5 minutes)

1. Open a terminal in the project root directory

2. Navigate to the backend folder:
   ```bash
   cd backend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```
   
   This will install:
   - Express.js (server framework)
   - Mongoose (MongoDB integration)
   - TypeScript (for type safety)
   - And other essential packages

4. Start the backend server:
   ```bash
   npm run dev
   ```

5. You should see:
   ```
   ✅ MongoDB connected successfully
   🚀 Server running on port 5000
   📍 http://localhost:5000
   ```

**✅ Backend is ready!** Keep this terminal window open.

### Step 2: Frontend Setup (5 minutes)

1. Open a **NEW** terminal window (keep the backend running!)

2. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```
   
   This will install:
   - Next.js (React framework)
   - Tailwind CSS (styling)
   - React YouTube (video player)
   - And other frontend packages

4. Start the frontend server:
   ```bash
   npm run dev
   ```

5. You should see:
   ```
   ▲ Next.js 14.0.3
   - Local: http://localhost:3000
   ```

**✅ Frontend is ready!**

### Step 3: Open the Application

1. Open your web browser

2. Go to: `http://localhost:3000`

3. You should see the Course LMS home page! 🎉

## First Time Usage Guide

### Adding Your First Course

1. Click the **"Add Course"** button on the home page

2. Fill in the course details:
   - **Title**: e.g., "React Complete Course" (required)
   - **Description**: e.g., "Learn React from scratch" (optional)
   - **Category**: e.g., "Programming" (optional)
   - **Thumbnail URL**: Leave blank or add a URL (optional)
   - **YouTube Playlist ID**: Optional

3. Click **"Save Course"**

4. Your course card will appear on the home page!

### Adding Videos to Your Course

1. Click on your course card to open it

2. Click the **"+"** button in the video list sidebar

3. Fill in the video details:
   - **Video Title**: e.g., "Introduction to React"
   - **YouTube Video ID**: See below for how to find this
   - **Duration**: In seconds, e.g., 600 for 10 minutes

4. Click **"Save"**

#### How to Find YouTube Video ID

From a YouTube URL like: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`

The Video ID is: `dQw4w9WgXcQ` (the part after `v=`)

**Example URLs:**
- Standard: `youtube.com/watch?v=VIDEO_ID`
- Short: `youtu.be/VIDEO_ID`
- Embed: `youtube.com/embed/VIDEO_ID`

### Watching and Tracking Progress

1. Click on any video in the list to watch it

2. The video will load in the player

3. Take notes in the **Notes** section below the video

4. Add resources (PDFs, links) in the **Resources** section

5. When done, click **"Mark Complete"** to:
   - Mark the video as completed ✓
   - Update your progress bar
   - Increase your daily streak 🔥

### Understanding the Streak System

**The streak counter (🔥) in the header shows:**
- **Current Streak**: How many consecutive days you've watched videos
- **Best Streak**: Your longest streak ever
- **Total Videos Watched**: Lifetime count

**How it works:**
- Watch at least 1 video today = Streak continues ✓
- Skip a day = Streak resets to 0 ✗
- Goal: Build a learning habit!

## Troubleshooting Common Issues

### Issue: "Cannot connect to database"
**Solution**: Check that the MongoDB connection string in `backend/.env` is correct

### Issue: Port 5000 already in use
**Solution**: 
```bash
# Kill the process using port 5000
# On Mac/Linux:
lsof -ti:5000 | xargs kill -9
# On Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Issue: Port 3000 already in use
**Solution**: Next.js will automatically suggest port 3001
- Just press 'Y' to use the alternate port

### Issue: Videos not loading
**Solution**: 
- Check that the YouTube Video ID is correct
- Make sure the video is set to "Unlisted" or "Public" in YouTube
- Private videos need special authentication

### Issue: Blank page or errors
**Solution**:
1. Clear the build cache:
   ```bash
   cd frontend
   rm -rf .next
   npm run dev
   ```
2. Check both terminal windows for error messages
3. Make sure both backend and frontend are running

## Development Tips

### Viewing the Database

Your data is stored in MongoDB Atlas. To view it:
1. Go to https://cloud.mongodb.com
2. Login with your credentials
3. Browse Collections → course-lms

### Making Changes

**Backend Changes:**
- Edit files in `backend/src/`
- Server auto-restarts (nodemon)
- Check terminal for errors

**Frontend Changes:**
- Edit files in `frontend/src/`
- Page auto-refreshes (Fast Refresh)
- Check browser console for errors

### Stopping the Servers

To stop either server:
1. Go to the terminal window
2. Press `Ctrl + C` (or `Cmd + C` on Mac)

### Restarting Everything

If things get weird:
1. Stop both servers (`Ctrl + C`)
2. Close all terminal windows
3. Follow Step 1 and Step 2 again

## Next Steps

Now that you're set up, you can:

1. **Import your YouTube courses**:
   - Create a course for each playlist
   - Add all video IDs from the playlist

2. **Customize the appearance**:
   - Toggle dark/light mode (moon icon in header)
   - Edit colors in `frontend/tailwind.config.js`

3. **Invite friends** (optional):
   - Deploy to Vercel/Netlify (frontend)
   - Deploy to Railway/Render (backend)
   - Share the URL!

## Quick Reference Commands

```bash
# Start Backend
cd backend && npm run dev

# Start Frontend
cd frontend && npm run dev

# Install Backend Dependencies
cd backend && npm install

# Install Frontend Dependencies
cd frontend && npm install

# Build Backend for Production
cd backend && npm run build

# Build Frontend for Production
cd frontend && npm run build
```

## Need Help?

Check the main README.md for:
- Complete API documentation
- Architecture details
- Advanced configuration
- Deployment guides

---

**Enjoy your personal learning management system! 📚🚀**

