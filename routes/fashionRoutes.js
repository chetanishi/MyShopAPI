import express from "express";

import {
    getFashions,
    getFashionById
} from "../controllers/fashionController.js";

const router = express.Router();

// GET all fashion products
router.get("/", getFashions);

// GET single fashion product
router.get("/:id", getFashionById);

export default router;