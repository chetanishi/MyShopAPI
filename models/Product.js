


import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        price: {
            type: Number,
            required: true
        },

        category: {
            type: String,
            required: true,
            lowercase: true
        },

        image: {
            type: String,
            required: true
        },

        discountPercentage: {
            type: Number,
            default: 0
        },

        stock: {
            type: Number,
            default: 0
        },

        brand: {
            type: String,
            default: "Generic"
        }
    },
    {
        timestamps: true
    }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
