import { Router } from "express";
import { deleteOrderinAdmin, deleteOrderinUser, placeOrder, updateOrderStatus, viewOrdersInAdmin, viewOrdersInUser } from "../controllers/orders.controller.js";
import auth from "../middleware/usersAuth.js";
import adminAuth from "../middleware/adminAuth.js";

const router = Router();

//admin
router.route('/viewInAdmin').post(adminAuth, viewOrdersInAdmin);
router.route('/update').post(adminAuth, updateOrderStatus);
router.route('/delete').post(adminAuth, deleteOrderinAdmin);

router.route('/placeOrder').post(auth, placeOrder);
router.route('/view').post(auth, viewOrdersInUser);
router.route('/cancel').post(auth, deleteOrderinUser);

export default router;