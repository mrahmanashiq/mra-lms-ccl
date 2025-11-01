import { Request, Response } from 'express';
import Video from '../models/Video';
import VideoProgress from '../models/VideoProgress';
import Course from '../models/Course';

// Get all videos for a course
export const getVideosByCourse = async (req: Request, res: Response) => {
  try {
    const videos = await Video.find({ courseId: req.params.courseId })
      .sort({ order: 1 });
    res.json(videos);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get video by ID
export const getVideoById = async (req: Request, res: Response) => {
  try {
    const video = await Video.findById(req.params.id);
    
    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    res.json(video);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Create video
export const createVideo = async (req: Request, res: Response) => {
  try {
    const video = new Video(req.body);
    await video.save();

    // Update course total videos count
    await Course.findByIdAndUpdate(video.courseId, {
      $inc: { totalVideos: 1 }
    });

    res.status(201).json(video);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Update video
export const updateVideo = async (req: Request, res: Response) => {
  try {
    const video = await Video.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    res.json(video);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Delete video
export const deleteVideo = async (req: Request, res: Response) => {
  try {
    const video = await Video.findByIdAndDelete(req.params.id);

    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    // Update course total videos count
    await Course.findByIdAndUpdate(video.courseId, {
      $inc: { totalVideos: -1 }
    });

    // Delete all progress for this video
    await VideoProgress.deleteMany({ videoId: req.params.id });

    res.json({ message: 'Video deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get videos with progress for a user
export const getVideosWithProgress = async (req: Request, res: Response) => {
  try {
    const { courseId, userId } = req.params;

    const videos = await Video.find({ courseId }).sort({ order: 1 });
    
    const videosWithProgress = await Promise.all(
      videos.map(async (video) => {
        const progress = await VideoProgress.findOne({
          videoId: video._id,
          userId
        });

        return {
          ...video.toObject(),
          progress: progress ? {
            completed: progress.completed,
            notes: progress.notes,
            watchTime: progress.watchTime,
            lastWatchedAt: progress.lastWatchedAt
          } : {
            completed: false,
            notes: '',
            watchTime: 0,
            lastWatchedAt: null
          }
        };
      })
    );

    res.json(videosWithProgress);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

