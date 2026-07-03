import { Router } from 'express';
import { getProducts, getProductBySlug, createProduct } from '../controllers/product.controller';
import { protect, adminOnly } from '../middleware/auth.middleware';

const router = Router();
router.route('/').get(getProducts).post(protect, adminOnly, createProduct);
router.route('/:slug').get(getProductBySlug);
export default router;
