import { Request, Response } from 'express';
import VideoProgress from '../models/VideoProgress';
import User from '../models/User';

// Update video progress (mark complete/incomplete)
export const updateVideoProgress = async (req: Request, res: Response) => {
  try {
    const { userId, videoId, courseId, completed, notes, watchTime } = req.body;

    let progress = await VideoProgress.findOne({ userId, videoId });

    if (!progress) {
      progress = new VideoProgress({
        userId,
        videoId,
        courseId,
        completed: completed || false,
        notes: notes || '',
        watchTime: watchTime || 0,
        lastWatchedAt: new Date()
      });
    } else {
      if (completed !== undefined) progress.completed = completed;
      if (notes !== undefined) progress.notes = notes;
      if (watchTime !== undefined) progress.watchTime = watchTime;
      progress.lastWatchedAt = new Date();
    }

    // If marking as completed for the first time
    if (completed && !progress.completedAt) {
      progress.completedAt = new Date();
      
      // Update user streak
      const user = await User.findById(userId);
      if (user) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const lastWatched = user.lastWatchedDate ? new Date(user.lastWatchedDate) : null;
        
        if (lastWatched) {
          lastWatched.setHours(0, 0, 0, 0);
          const diffTime = today.getTime() - lastWatched.getTime();
          const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

          if (diffDays === 0) {
            // Same day, no change needed
          } else if (diffDays === 1) {
            // Consecutive day, increment streak
            user.currentStreak += 1;
          } else {
            // Streak broken, reset to 1
            user.currentStreak = 1;
          }
        } else {
          // First video watched
          user.currentStreak = 1;
        }

        // Update longest streak
        if (user.currentStreak > user.longestStreak) {
          user.longestStreak = user.currentStreak;
        }

        user.lastWatchedDate = new Date();
        user.totalVideosWatched += 1;
        
        await user.save();
      }
    }

    // If unmarking as completed
    if (completed === false && progress.completedAt) {
      progress.completedAt = null;
    }

    await progress.save();
    res.json(progress);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get progress for a specific video
export const getVideoProgress = async (req: Request, res: Response) => {
  try {
    const { videoId, userId } = req.params;

    const progress = await VideoProgress.findOne({ videoId, userId });

    if (!progress) {
      return res.json({
        completed: false,
        notes: '',
        watchTime: 0,
        lastWatchedAt: null
      });
    }

    res.json(progress);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get all progress for a user
export const getAllProgressByUser = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    const progress = await VideoProgress.find({ userId })
      .populate('videoId')
      .populate('courseId')
      .sort({ lastWatchedAt: -1 });

    res.json(progress);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Update notes for a video
export const updateVideoNotes = async (req: Request, res: Response) => {
  try {
    const { userId, videoId, courseId, notes } = req.body;

    let progress = await VideoProgress.findOne({ userId, videoId });

    if (!progress) {
      progress = new VideoProgress({
        userId,
        videoId,
        courseId,
        notes,
        lastWatchedAt: new Date()
      });
    } else {
      progress.notes = notes;
      progress.lastWatchedAt = new Date();
    }

    await progress.save();
    res.json(progress);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

