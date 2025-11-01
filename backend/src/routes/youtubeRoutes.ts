import express from 'express';
import { importPlaylistVideos } from '../controllers/youtubeController';

const router = express.Router();

router.post('/import/:courseId/:playlistId', importPlaylistVideos);

export default router;

