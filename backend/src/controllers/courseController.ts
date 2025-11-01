import { Request, Response } from 'express';
import Course from '../models/Course';
import Video from '../models/Video';
import VideoProgress from '../models/VideoProgress';
import { fetchVideosFromPlaylist } from '../services/youtubeService';

// Get all courses
export const getAllCourses = async (req: Request, res: Response) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json(courses);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get course by ID
export const getCourseById = async (req: Request, res: Response) => {
  try {
    const course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    res.json(course);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Create course
export const createCourse = async (req: Request, res: Response) => {
  try {
    const course = new Course(req.body);
    await course.save();
    
    // If playlist ID is provided, try to import videos automatically
    if (course.youtubePlaylistId && process.env.YOUTUBE_API_KEY) {
      // Import videos in background (don't wait)
      const courseIdStr = (course._id as any).toString();
      importVideosFromPlaylist(courseIdStr, course.youtubePlaylistId).catch(err => {
        console.error('Background video import failed:', err);
      });
    }
    
    res.status(201).json(course);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Helper function to import videos from playlist
async function importVideosFromPlaylist(courseId: string, playlistId: string) {
  try {
    const videos = await fetchVideosFromPlaylist(playlistId, process.env.YOUTUBE_API_KEY);
    
    // Save videos to database
    for (const videoData of videos) {
      const existingVideo = await Video.findOne({
        courseId,
        youtubeVideoId: videoData.youtubeVideoId
      });

      if (!existingVideo) {
        const video = new Video({
          ...videoData,
          courseId
        });
        await video.save();
      }
    }

    // Update course total videos count
    const totalVideos = await Video.countDocuments({ courseId });
    await Course.findByIdAndUpdate(courseId, { totalVideos });

    console.log(`✅ Imported ${videos.length} videos from playlist ${playlistId}`);
  } catch (error: any) {
    console.error(`❌ Failed to import videos: ${error.message}`);
    throw error;
  }
}

// Update course
export const updateCourse = async (req: Request, res: Response) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    res.json(course);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Delete course
export const deleteCourse = async (req: Request, res: Response) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    // Also delete all videos and progress for this course
    await Video.deleteMany({ courseId: req.params.id });
    await VideoProgress.deleteMany({ courseId: req.params.id });

    res.json({ message: 'Course deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get course progress for a user
export const getCourseProgress = async (req: Request, res: Response) => {
  try {
    const { courseId, userId } = req.params;

    const totalVideos = await Video.countDocuments({ courseId });
    const completedVideos = await VideoProgress.countDocuments({
      courseId,
      userId,
      completed: true
    });

    const progressPercentage = totalVideos > 0 
      ? Math.round((completedVideos / totalVideos) * 100) 
      : 0;

    res.json({
      totalVideos,
      completedVideos,
      remainingVideos: totalVideos - completedVideos,
      progressPercentage
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

