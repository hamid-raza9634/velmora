import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true },
  customer: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    city: { type: String, required: true },
    address: { type: String, required: true }
  },
  items: { type: Array, required: true },
  subtotal: { type: Number, required: true },
  shipping: { type: Number, required: true },
  total: { type: Number, required: true },
  paymentMethod: { type: String, enum: ["COD", "Bank Transfer", "JazzCash", "Easypaisa", "Card"], default: "COD" },
  paymentStatus: { type: String, default: "Unpaid" },
  status: { type: String, default: "Pending" }
}, { timestamps: true });

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
