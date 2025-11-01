import express from 'express';
import {
  getResourcesByVideo,
  createResource,
  updateResource,
  deleteResource
} from '../controllers/resourceController';

const router = express.Router();

router.get('/video/:videoId', getResourcesByVideo);
router.post('/', createResource);
router.put('/:id', updateResource);
router.delete('/:id', deleteResource);

export default router;

