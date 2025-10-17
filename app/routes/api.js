import Router from "express";
import ProductController from "../controllers/productController.js";
import CustomerController from "../controllers/customerController.js";

const router = Router();

router.get("/products", ProductController.index);
router.post("/products", ProductController.store);
router.put("/products", ProductController.update);
router.delete("/products", ProductController.destroy);

router.get("/customers", CustomerController.index);
router.post("/customers", CustomerController.store);
router.put("/customers", CustomerController.update);
router.delete("/customers", CustomerController.destroy);

export default router;