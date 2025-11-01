import express from 'express';
import {
  getVideosByCourse,
  getVideoById,
  createVideo,
  updateVideo,
  deleteVideo,
  getVideosWithProgress
} from '../controllers/videoController';

const router = express.Router();

router.get('/course/:courseId', getVideosByCourse);
router.get('/course/:courseId/user/:userId', getVideosWithProgress);
router.get('/:id', getVideoById);
router.post('/', createVideo);
router.put('/:id', updateVideo);
router.delete('/:id', deleteVideo);

export default router;

