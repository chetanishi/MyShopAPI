


import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";
import generalProductsBatch2 from "./data/generalProductsBatch2.js";

dotenv.config();

const importGeneralProducts = async () => {
    try {
        await connectDB();

        let added = 0;
        let skipped = 0;

        for (const product of generalProductsBatch2) {
            // Check whether this product already exists
            const existingProduct = await Product.findOne({
                title: product.title,
                category: "products"
            });

            if (existingProduct) {
                console.log(`Skipped duplicate: ${product.title}`);
                skipped++;
                continue;
            }

            // Check required fields
            if (!product.image || !product.image.trim()) {
                console.log(`Skipped: Missing image - ${product.title}`);
                skipped++;
                continue;
            }

            await Product.create(product);

            console.log(`Added: ${product.title}`);
            added++;
        }

        console.log("--------------------------------");
        console.log("Batch 2 Import Completed!");
        console.log("Added:", added);
        console.log("Skipped:", skipped);

        const total = await Product.countDocuments({
            category: "products"
        });

        console.log("Total General Products:", total);

        process.exit(0);

    } catch (error) {
        console.log("Import Error:", error.message);
        process.exit(1);
    }
};

importGeneralProducts();
