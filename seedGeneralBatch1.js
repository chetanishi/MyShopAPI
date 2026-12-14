


import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";
import generalProductsBatch1 from "./data/generalProductsBatch1.js";

dotenv.config();

const importGeneralProducts = async () => {
    try {
        await connectDB();

        // Check existing product names to avoid duplicates
        for (const product of generalProductsBatch1) {
            const existingProduct = await Product.findOne({
                title: product.title,
                category: "products"
            });

            if (existingProduct) {
                console.log(`Skipped duplicate: ${product.title}`);
                continue;
            }

            await Product.create(product);
            console.log(`Added: ${product.title}`);
        }

        console.log("General Products Batch 1 Imported Successfully!");

        process.exit(0);
    } catch (error) {
        console.log("Import Error:", error.message);
        process.exit(1);
    }
};

importGeneralProducts();
