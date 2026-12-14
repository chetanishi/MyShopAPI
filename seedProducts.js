


import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";
import products from "./data/products.js";

dotenv.config();

const importProducts = async () => {
    try {
        await connectDB();

        // Insert products into MongoDB
        await Product.insertMany(products);

        console.log("Products Imported Successfully!");

        process.exit();
    } catch (error) {
        console.log("Error importing products:", error.message);
        process.exit(1);
    }
};

importProducts();
