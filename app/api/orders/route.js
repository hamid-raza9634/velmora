import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/db";
import Product from "../../../models/Product";
import Order from "../../../models/Order";

export async function POST(request) {
  try {
    const body = await request.json();
    const c = body.customer || {};
    if (!c.name || !c.email || !c.phone || !c.city || !c.address || !Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: "Complete all customer details and add at least one item." }, { status: 400 });
    }
    if (!["COD","Bank Transfer","JazzCash","Easypaisa","Card"].includes(body.paymentMethod)) return NextResponse.json({ error: "Invalid payment method." }, { status: 400 });
    await connectDB();
    let subtotal = 0;
    const verifiedItems = [];
    for (const item of body.items) {
      const product = await Product.findOne({ slug: item.slug });
      if (!product) return NextResponse.json({ error: `Product ${item.name || ""} is unavailable. Refresh your bag and try again.` }, { status: 400 });
      const variant = product.variants.find(v => v.size === item.size && v.color === item.color);
      const quantity = Math.max(1, Math.min(10, Number(item.quantity) || 1));
      if (!variant || variant.stock < quantity) return NextResponse.json({ error: `${product.name}: selected variant is unavailable.` }, { status: 400 });
      subtotal += product.price * quantity;
      verifiedItems.push({ productId: product._id, name: product.name, slug: product.slug, price: product.price, quantity, size: variant.size, color: variant.color });
    }
    const shipping = subtotal >= 5000 ? 0 : 200;
    const order = await Order.create({
      orderNumber: `VEL-${Date.now().toString().slice(-8)}`,
      customer: { name: String(c.name).slice(0,100), email: String(c.email).slice(0,150), phone: String(c.phone).slice(0,30), city: String(c.city).slice(0,80), address: String(c.address).slice(0,500) },
      items: verifiedItems, subtotal, shipping, total: subtotal + shipping,
      paymentMethod: body.paymentMethod,
      paymentStatus: body.paymentMethod === "COD" ? "Unpaid" : "Awaiting Verification"
    });
    return NextResponse.json({ order: { orderNumber: order.orderNumber, total: order.total } }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Could not place order. Check your database connection and try again." }, { status: 500 });
  }
}
