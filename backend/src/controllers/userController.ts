import { Request, Response } from 'express';
import User from '../models/User';

// Get or create user
export const getOrCreateUser = async (req: Request, res: Response) => {
  try {
    const { username, email } = req.body;

    let user = await User.findOne({ email });

    if (!user) {
      user = new User({ username, email });
      await user.save();
    }

    res.json(user);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get user by ID
export const getUserById = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Update streak
export const updateStreak = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const lastWatched = user.lastWatchedDate ? new Date(user.lastWatchedDate) : null;
    
    if (lastWatched) {
      lastWatched.setHours(0, 0, 0, 0);
      const diffTime = today.getTime() - lastWatched.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 0) {
        // Same day, no change needed
        return res.json(user);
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
    res.json(user);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get user stats
export const getUserStats = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Check if streak is still valid
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (user.lastWatchedDate) {
      const lastWatched = new Date(user.lastWatchedDate);
      lastWatched.setHours(0, 0, 0, 0);
      const diffTime = today.getTime() - lastWatched.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      // If more than 1 day has passed, streak is broken
      if (diffDays > 1) {
        user.currentStreak = 0;
        await user.save();
      }
    }

    res.json({
      currentStreak: user.currentStreak,
      longestStreak: user.longestStreak,
      totalVideosWatched: user.totalVideosWatched,
      lastWatchedDate: user.lastWatchedDate
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

