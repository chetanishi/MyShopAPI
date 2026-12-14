


import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";
import fashionBatch1 from "./data/fashionBatch1.js";

dotenv.config();

const replaceFashionProducts = async () => {
    try {
        await connectDB();

        // Delete all existing fashion products
        const deleted = await Product.deleteMany({
            category: "fashions"
        });

        console.log(`Deleted ${deleted.deletedCount} old fashion products`);

        // Insert the 57 products from fashionBatch1.js
        const inserted = await Product.insertMany(fashionBatch1);

        console.log(`Successfully inserted ${inserted.length} fashion products`);

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        await mongoose.connection.close();
    }
};

replaceFashionProducts();
