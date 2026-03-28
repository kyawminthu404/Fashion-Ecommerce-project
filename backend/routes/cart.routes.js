import { Router } from "express";
import { addToCart, removeCart, updateCart, viewCart } from "../controllers/cart.controller.js";
import auth from "../middleware/usersAuth.js";

const router = Router();

router.route('/create').post(auth, addToCart);
router.route('/view').post(auth, viewCart);
router.route('/update').post(auth, updateCart);
router.route('/delete').post(auth, removeCart);

export default router;