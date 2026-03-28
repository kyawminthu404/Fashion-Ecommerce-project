import { Router } from "express";
import { adminLogin, updateUserPassword, userLogin, userRegister } from "../controllers/users.controller.js";

const router = Router();

router.route('/register').post(userRegister);
router.route('/login').post(userLogin);
router.route('/adminLogin').post(adminLogin);
router.route('/update').post(updateUserPassword);

export default router;