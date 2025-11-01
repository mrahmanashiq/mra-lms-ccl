import express from 'express';
import {
  getOrCreateUser,
  getUserById,
  updateStreak,
  getUserStats
} from '../controllers/userController';

const router = express.Router();

router.post('/', getOrCreateUser);
router.get('/:id', getUserById);
router.post('/:id/streak', updateStreak);
router.get('/:id/stats', getUserStats);

export default router;

