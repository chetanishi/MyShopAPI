


import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";
import electronicsBatch1 from "./data/electronicsBatch1.js";

dotenv.config();

const importElectronics = async () => {
    try {
        await connectDB();

        let added = 0;
        let skipped = 0;

        for (const product of electronicsBatch1) {
            // Check for an existing product
            const existingProduct = await Product.findOne({
                title: product.title,
                category: "electronics"
            });

            if (existingProduct) {
                console.log(`Skipped duplicate: ${product.title}`);
                skipped++;
                continue;
            }

            // Validate required fields
            if (!product.image || !product.image.trim()) {
                console.log(`Skipped: Missing image - ${product.title}`);
                skipped++;
                continue;
            }

            await Product.create(product);

            console.log(`Added: ${product.title}`);
            added++;
        }

        const total = await Product.countDocuments({
            category: "electronics"
        });

        console.log("--------------------------------");
        console.log("Electronics Batch 1 Completed!");
        console.log("Added:", added);
        console.log("Skipped:", skipped);
        console.log("Total Electronics:", total);

        process.exit(0);

    } catch (error) {
        console.log("Import Error:", error.message);
        process.exit(1);
    }
};

importElectronics();
