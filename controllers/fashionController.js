

import Product from "../models/Product.js";

// Get all fashion products
export const getFashions = async (req, res) => {
    try {
        const fashions = await Product.find({
            category: "fashions"
        });

        res.status(200).json({
            success: true,
            total: fashions.length,
            fashions
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get single fashion product by ID
export const getFashionById = async (req, res) => {
    try {
        const fashion = await Product.findOne({
            _id: req.params.id,
            category: "fashions"
        });

        if (!fashion) {
            return res.status(404).json({
                success: false,
                message: "Fashion product not found"
            });
        }

        res.status(200).json({
            success: true,
            fashion
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid fashion product ID"
        });
    }
};