import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/db";
import Product from "../../../models/Product";
import { demoProducts } from "../../../lib/products";
import { isAdminRequest } from "../../../lib/auth";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    await connectDB();
    if (searchParams.get("slug")) {
      const product = await Product.findOne({ slug: searchParams.get("slug") }).lean();
      const found = product || demoProducts.find(p => p.slug === searchParams.get("slug"));
      return NextResponse.json({ product: found ? { ...found, _id: String(found._id) } : null });
    }
    const products = await Product.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({ products: products.length ? products.map(p => ({ ...p, _id: String(p._id) })) : demoProducts });
  } catch (error) {
    return NextResponse.json({ products: demoProducts, warning: "Database unavailable; showing demo catalog." });
  }
}

export async function POST(request) {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await request.json();
    const slug = String(body.slug || "").toLowerCase().trim();
    if (!body.name || !slug || !["Men","Women","Kids"].includes(body.category) || !Number.isFinite(Number(body.price)) || Number(body.price) < 0) {
      return NextResponse.json({ error: "Please provide a name, unique slug, valid category and price." }, { status: 400 });
    }
    await connectDB();
    const product = await Product.create({ ...body, slug, price: Number(body.price) });
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.code === 11000 ? "That slug is already in use." : "Could not save product." }, { status: 400 });
  }
}

export async function DELETE(request) {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const id = new URL(request.url).searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Product id is required." }, { status: 400 });
    await connectDB();
    await Product.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Could not delete product." }, { status: 400 });
  }
}
