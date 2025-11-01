import express from 'express';
import {
  updateVideoProgress,
  getVideoProgress,
  getAllProgressByUser,
  updateVideoNotes
} from '../controllers/progressController';

const router = express.Router();

router.post('/', updateVideoProgress);
router.get('/video/:videoId/user/:userId', getVideoProgress);
router.get('/user/:userId', getAllProgressByUser);
router.post('/notes', updateVideoNotes);

export default router;

