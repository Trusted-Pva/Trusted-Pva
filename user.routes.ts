import { Router } from 'express';
import { getUsers, updateUserRole } from '../controllers/user.controller';
import { protect, adminOnly } from '../middleware/auth.middleware';

const router = Router();
router.route('/').get(protect, adminOnly, getUsers);
router.route('/:id/role').put(protect, adminOnly, updateUserRole);
export default router;
