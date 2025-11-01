# 📚 Course LMS - YouTube Course Learning Management System

A personal learning management system designed for tracking YouTube courses with progress monitoring, streak tracking, notes, and resources. Built for course collectors who want to organize and track their learning journey.

## ✨ Features

### 🎯 Core Features
- **YouTube Video Integration**: Embed private/unlisted YouTube videos directly in your course
- **Progress Tracking**: Mark videos as complete and track your overall course progress
- **Streak System**: Daily learning streak tracking (like Duolingo/LeetCode)
  - Current streak counter
  - Longest streak tracker
  - Automatic streak break detection if you miss a day
- **Notes Per Video**: Take and save notes for each video
- **Resource Management**: Add PDFs, links, and files to any video
- **Dark Mode**: Beautiful dark theme for comfortable learning (default)

### 📊 Dashboard Features
- Course overview with progress bars
- Completion percentage tracking
- Videos remaining counter
- Total videos watched counter
- Real-time streak display in header

### 🎨 UI/UX
- Modern, responsive design
- Smooth transitions and animations
- Mobile-friendly interface
- Clean, intuitive navigation

## 🛠️ Tech Stack

### Backend
- **Node.js** with **Express.js**
- **TypeScript** for type safety
- **MongoDB** for database
- **Mongoose** for ODM

### Frontend
- **Next.js 14** (React 18)
- **TypeScript**
- **Tailwind CSS** for styling
- **React YouTube** for video embedding
- **Lucide React** for icons
- **Axios** for API calls

## 📁 Project Structure

```
mra-ccl/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts
│   │   ├── controllers/
│   │   │   ├── userController.ts
│   │   │   ├── courseController.ts
│   │   │   ├── videoController.ts
│   │   │   ├── progressController.ts
│   │   │   └── resourceController.ts
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   ├── Course.ts
│   │   │   ├── Video.ts
│   │   │   ├── VideoProgress.ts
│   │   │   └── Resource.ts
│   │   ├── routes/
│   │   │   ├── userRoutes.ts
│   │   │   ├── courseRoutes.ts
│   │   │   ├── videoRoutes.ts
│   │   │   ├── progressRoutes.ts
│   │   │   └── resourceRoutes.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── course/[id]/
│   │   │   │   └── page.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── globals.css
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   ├── CourseCard.tsx
│   │   │   ├── VideoList.tsx
│   │   │   └── VideoPlayer.tsx
│   │   ├── context/
│   │   │   └── AppContext.tsx
│   │   ├── lib/
│   │   │   └── api.ts
│   │   └── types/
│   │       └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── next.config.js
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- MongoDB Atlas account (connection string provided)
- npm or yarn package manager

### Installation

#### 1. Clone the repository
```bash
cd mra-ccl
```

#### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# The .env file is already configured with MongoDB connection

# Run development server
npm run dev
```

The backend server will start on `http://localhost:5000`

#### 3. Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

The frontend will start on `http://localhost:3000`

### 🎬 Quick Start Guide

1. **Open your browser** and go to `http://localhost:3000`

2. **Add your first course**:
   - Click "Add Course" button
   - Enter course title (required)
   - Add description, category, and thumbnail (optional)
   - Click "Save Course"

3. **Add videos to your course**:
   - Click on a course to open it
   - Click the "+" button in the video list
   - Enter video title and YouTube Video ID
   - Example YouTube Video ID: If URL is `https://www.youtube.com/watch?v=dQw4w9WgXcQ`, then ID is `dQw4w9WgXcQ`
   - Click "Save"

4. **Start learning**:
   - Click on a video to watch it
   - Mark videos as complete using the "Mark Complete" button
   - Add notes in the notes section
   - Add resources (links, PDFs) for reference

5. **Track your streak**:
   - Watch at least one video per day to maintain your streak
   - Your streak is displayed in the header
   - If you skip a day, your streak resets to 0

## 📝 API Endpoints

### Users
- `POST /api/users` - Create or get user
- `GET /api/users/:id` - Get user by ID
- `GET /api/users/:id/stats` - Get user statistics
- `POST /api/users/:id/streak` - Update user streak

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses` - Create new course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course
- `GET /api/courses/:courseId/progress/:userId` - Get course progress

### Videos
- `GET /api/videos/course/:courseId` - Get videos by course
- `GET /api/videos/course/:courseId/user/:userId` - Get videos with progress
- `GET /api/videos/:id` - Get video by ID
- `POST /api/videos` - Create new video
- `PUT /api/videos/:id` - Update video
- `DELETE /api/videos/:id` - Delete video

### Progress
- `POST /api/progress` - Update video progress
- `GET /api/progress/video/:videoId/user/:userId` - Get video progress
- `GET /api/progress/user/:userId` - Get all user progress
- `POST /api/progress/notes` - Update video notes

### Resources
- `GET /api/resources/video/:videoId` - Get resources by video
- `POST /api/resources` - Create new resource
- `PUT /api/resources/:id` - Update resource
- `DELETE /api/resources/:id` - Delete resource

## 🎯 How the Streak System Works

The streak system encourages daily learning:

1. **Starting a Streak**: Complete any video to start your streak at 1 day
2. **Maintaining Streak**: Complete at least one video each day to increase your streak
3. **Streak Break**: If you don't complete any video for more than 24 hours, your streak resets to 0
4. **Best Streak**: Your longest streak is automatically tracked and displayed

The streak is checked and updated every time you mark a video as complete.

## 🎨 Customization

### Adding Your Own Branding
- Edit `frontend/src/components/Header.tsx` to change the logo/title
- Modify `frontend/src/app/globals.css` for custom styles
- Update `frontend/tailwind.config.js` for theme colors

### Database Configuration
If you want to use a different MongoDB database:
1. Update `backend/.env` with your MongoDB connection string
2. Restart the backend server

## 🔧 Development Scripts

### Backend
```bash
npm run dev      # Start development server with hot reload
npm run build    # Build TypeScript to JavaScript
npm start        # Start production server
```

### Frontend
```bash
npm run dev      # Start Next.js development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 📱 Mobile Support

The application is fully responsive and works great on:
- Desktop browsers
- Tablets
- Mobile phones

## 🔒 Privacy & Security

- All videos are private/unlisted YouTube videos
- Data is stored in your personal MongoDB database
- No third-party analytics or tracking
- Designed for personal or small group use

## 🤝 Sharing with Friends

To share with friends:
1. Deploy the application to a hosting service (Vercel, Railway, etc.)
2. Share the URL with your friends
3. Each user will have their own progress tracking
4. All users share the same course library

## 📄 License

MIT License - Feel free to use this for personal or educational purposes.

## 🙏 Acknowledgments

- Built with love for course collectors
- Inspired by Udemy, LeetCode, and Duolingo
- Icons by Lucide React

## 🐛 Troubleshooting

### Backend won't start
- Check if MongoDB connection string is correct in `.env`
- Ensure port 5000 is not in use
- Run `npm install` again

### Frontend won't start
- Ensure backend is running first
- Check if port 3000 is available
- Clear `.next` folder and rebuild: `rm -rf .next && npm run dev`

### Videos not loading
- Verify the YouTube Video ID is correct
- Make sure the video is set to "Unlisted" or "Private" in YouTube
- Check browser console for errors

### Streak not updating
- Ensure backend is running
- Check if user is properly initialized
- Look for errors in browser developer console

## 📞 Support

For issues or questions, please check the code comments or review the API documentation above.

---

**Happy Learning! 🚀📚**

