import mongoose from "mongoose";

const VariantSchema = new mongoose.Schema({
  size: { type: String, required: true, trim: true },
  color: { type: String, required: true, trim: true },
  stock: { type: Number, required: true, min: 0, default: 0 }
}, { _id: false });

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  description: { type: String, default: "" },
  category: { type: String, required: true, enum: ["Men", "Women", "Kids"] },
  price: { type: Number, required: true, min: 0 },
  compareAtPrice: { type: Number, min: 0, default: null },
  image: { type: String, default: "" },
  variants: { type: [VariantSchema], default: [] },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
