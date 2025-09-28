import express from 'express';
import { addToCart, clearCart, decreaseProductQty, getUserCart, removeProductFromCart } from '../Controllers/cart.js';
import {isAuthenticated} from '../Middlewares/Auth.js';

const router = express.Router();


// add to cart
// @api - /api/cart/add
router.post('/add', isAuthenticated,addToCart);

// get user cart
router.get('/user', isAuthenticated, getUserCart);

// remove product from cart
router.delete('/remove/:productId', isAuthenticated, removeProductFromCart);

// clear cart
router.delete('/clear', isAuthenticated, clearCart);

// decrease qty from cart
router.post('/--qty', isAuthenticated, decreaseProductQty)

export default router;
