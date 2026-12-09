
import { Router } from "express";

import {
  createProduct,
  deleteProduct,
  getProduct,
  getProducts,
  updateProduct,
} from "../controllers/product.controller";

import {
  shouldBeAdmin,
} from "../middleware/authMiddleware";

const router: Router = Router();

// API công khai
router.get("/", getProducts);
router.get("/:id", getProduct);

// API dành cho quản trị viên
router.post("/", shouldBeAdmin, createProduct);
router.put("/:id", shouldBeAdmin, updateProduct);
router.delete("/:id", shouldBeAdmin, deleteProduct);

export default router;
