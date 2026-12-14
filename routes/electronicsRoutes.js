import express from "express";

import {
    getElectronics,
    getElectronicsById
} from "../controllers/electronicsController.js";

const router = express.Router();

// GET all electronics
router.get("/", getElectronics);

// GET single electronics product
router.get("/:id", getElectronicsById);

export default router;