import express from "express";

import {
    getProducts,
    getProductById
} from "../controllers/productController.js";

const router = express.Router();

// GET all general products
router.get("/", getProducts);

// GET single product by ID
router.get("/:id", getProductById);

export default router;