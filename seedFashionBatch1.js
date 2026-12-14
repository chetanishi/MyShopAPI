


import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";
import fashionBatch2 from "./data/fashionBatch1.js";

dotenv.config();

const importFashionBatch2 = async () => {
    try {
        await connectDB();

        let added = 0;
        let skipped = 0;

        for (const product of fashionBatch2) {
            // Check whether this product already exists
            const existingProduct = await Product.findOne({
                title: product.title,
                category: "fashions"
            });

            if (existingProduct) {
                skipped++;
                continue;
            }

            // Do not insert products without an image
            if (!product.image || !product.image.trim()) {
                skipped++;
                continue;
            }

            await Product.create(product);
            added++;
        }

        const total = await Product.countDocuments({
            category: "fashions"
        });

        console.log("Fashion Batch 2 Import Completed!");
        console.log("New Products Added:", added);
        console.log("Products Skipped:", skipped);
        console.log("Total Fashion Products in Database:", total);

        process.exit(0);

    } catch (error) {
        console.log("Error importing fashion products:", error.message);
        process.exit(1);
    }
};

importFashionBatch2();
