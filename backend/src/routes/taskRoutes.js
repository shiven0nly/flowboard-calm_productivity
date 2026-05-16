import express from 'express';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  reorderTasks,
} from '../controllers/taskController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, createTask);
router.route('/reorder').put(protect, reorderTasks);
router.route('/:boardId').get(protect, getTasks);
router.route('/:id').put(protect, updateTask).delete(protect, deleteTask);

export default router;
