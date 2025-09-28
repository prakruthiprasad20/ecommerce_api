import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    createdAt: {type:Date, default:Date.now}

}, { strict: false });



export const Product = mongoose.model("Product", productSchema);