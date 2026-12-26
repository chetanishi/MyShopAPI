


import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import electronicsRoutes from "./routes/electronicsRoutes.js";
import fashionRoutes from "./routes/fashionRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Connect MongoDB
connectDB();

app.use("/api/products", productRoutes);
app.use("/api/electronics", electronicsRoutes);
app.use("/api/fashions", fashionRoutes);

// Test API
app.get("/", (req, res) => {
    res.status(200).json({
        message: "MyShop Product API is Running Successfully"
    });
});

const PORT = process.env.PORT || 3200;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
