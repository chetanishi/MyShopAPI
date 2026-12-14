

import Product from "../models/Product.js";

// Get all electronics
export const getElectronics = async (req, res) => {
    try {
        const electronics = await Product.find({
            category: "electronics"
        });

        res.status(200).json({
            success: true,
            total: electronics.length,
            electronics
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get single electronics product by ID
export const getElectronicsById = async (req, res) => {
    try {
        const electronics = await Product.findOne({
            _id: req.params.id,
            category: "electronics"
        });

        if (!electronics) {
            return res.status(404).json({
                success: false,
                message: "Electronics product not found"
            });
        }

        res.status(200).json({
            success: true,
            electronics
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid electronics product ID"
        });
    }
};