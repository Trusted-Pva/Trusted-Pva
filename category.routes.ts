import { Router } from 'express';
import { getCategories, createCategory } from '../controllers/category.controller';
import { protect, adminOnly } from '../middleware/auth.middleware';

const router = Router();
router.route('/').get(getCategories).post(protect, adminOnly, createCategory);
export default router;
