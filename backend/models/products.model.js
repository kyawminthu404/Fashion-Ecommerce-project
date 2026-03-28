import mongoose, { Schema } from "mongoose";

const productSchema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  foto: { type: Array, required: true },
  image: { type: Array, required: true },
  ratings: { type: Object, required: true},
  brand: { type: String, required: true },
  sizes: { type: Array, required: true },
  type: { type: String, required: true },
  category: { type: String, required: true },
  subCategory: { type: String, required: true },
  bestSeller: { type: Boolean },
  date: { type: Number, required: true }
});

export const Product = mongoose.model("Product", productSchema);