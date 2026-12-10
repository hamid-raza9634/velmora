import { connectDB } from "./db";
import Product from "../models/Product";

export const demoProducts = [
  { _id: "demo-1", slug: "essential-oversized-tee", name: "Essential Oversized Tee", category: "Men", price: 1890, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900", featured: true, variants: [{size:"S",color:"Black",stock:10},{size:"M",color:"Black",stock:10},{size:"L",color:"Black",stock:10}] },
  { _id: "demo-2", slug: "relaxed-linen-shirt", name: "Relaxed Linen Shirt", category: "Men", price: 3490, image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=900", featured: true, variants: [{size:"M",color:"Ivory",stock:8},{size:"L",color:"Ivory",stock:8}] },
  { _id: "demo-3", slug: "everyday-knit-top", name: "Everyday Knit Top", category: "Women", price: 2490, image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=900", featured: true, variants: [{size:"S",color:"Cream",stock:6},{size:"M",color:"Cream",stock:6}] },
  { _id: "demo-4", slug: "classic-denim", name: "Classic Straight Denim", category: "Women", price: 4290, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900", featured: false, variants: [{size:"28",color:"Blue",stock:7},{size:"30",color:"Blue",stock:7}] },
  { _id: "demo-5", slug: "junior-cotton-set", name: "Junior Cotton Set", category: "Kids", price: 2190, image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900", featured: false, variants: [{size:"4Y",color:"Sand",stock:5},{size:"6Y",color:"Sand",stock:5}] }
];

export async function getProducts() {
  try {
    await connectDB();
    let rows = await Product.find().sort({ createdAt: -1 }).lean();
    if (!rows.length) {
      const seedRows = demoProducts.map(({ _id, ...product }) => product);
      await Product.insertMany(seedRows);
      rows = await Product.find().sort({ createdAt: -1 }).lean();
    }
    return rows.map(x => ({ ...x, _id: String(x._id) }));
  } catch {
    return demoProducts;
  }
}
