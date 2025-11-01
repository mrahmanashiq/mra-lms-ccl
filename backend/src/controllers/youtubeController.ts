import { Request, Response } from 'express';
import Course from '../models/Course';
import Video from '../models/Video';
import { fetchVideosFromPlaylist } from '../services/youtubeService';

/**
 * Import videos from a YouTube playlist to a course
 */
export const importPlaylistVideos = async (req: Request, res: Response) => {
  try {
    const { courseId, playlistId } = req.params;
    const apiKey = process.env.YOUTUBE_API_KEY;

    if (!apiKey) {
      return res.status(400).json({ 
        error: 'YouTube API key not configured. Please add YOUTUBE_API_KEY to your .env file to import videos automatically.',
        requiresApiKey: true
      });
    }

    // Verify course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    // Fetch videos from playlist
    const videos = await fetchVideosFromPlaylist(playlistId, apiKey);

    if (videos.length === 0) {
      return res.json({
        message: 'No videos found in playlist',
        imported: 0,
        skipped: 0
      });
    }

    // Save videos to database
    let imported = 0;
    let skipped = 0;

    for (const videoData of videos) {
      // Check if video already exists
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
        imported++;
      } else {
        skipped++;
      }
    }

    // Update course total videos count
    const totalVideos = await Video.countDocuments({ courseId });
    await Course.findByIdAndUpdate(courseId, { totalVideos });

    res.json({
      message: `Successfully imported ${imported} video(s)`,
      imported,
      skipped,
      total: imported + skipped
    });
  } catch (error: any) {
    res.status(500).json({ 
      error: error.message,
      requiresApiKey: error.message.includes('API key')
    });
  }
};

