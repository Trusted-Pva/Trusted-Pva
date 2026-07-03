import { Router } from 'express';
import { createOrder, getMyOrders, getAllOrders } from '../controllers/order.controller';
import { protect, adminOnly } from '../middleware/auth.middleware';

const router = Router();
router.route('/').post(protect, createOrder).get(protect, adminOnly, getAllOrders);
router.route('/myorders').get(protect, getMyOrders);
export default router;
