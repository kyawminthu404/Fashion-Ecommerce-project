import { Router } from "express";
import { addProduct, listProduct, removeProduct, singleProduct } from "../controllers/products.controller.js";
import upload from "../middleware/multer.js";
import adminAuth from "../middleware/adminAuth.js";

const router = Router();

router.route('/add').post(adminAuth, upload.fields([
  { name: "foto1", maxCount: 1},
  { name: "foto2", maxCount: 1},
  { name: "foto3", maxCount: 1},
  { name: "foto4", maxCount: 1},

  { name: "image1", maxCount: 1 },
  { name: "image2", maxCount: 1 },
  { name: "image3", maxCount: 1 },
  { name: "image4", maxCount: 1 }
]), addProduct);
router.route('/list').get(listProduct);
router.route('/remove').post(adminAuth, removeProduct);
router.route('/view').post(singleProduct);

export default router;