import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProductCard from "../../components/ProductCard";
import { getProducts } from "../../lib/products";

export default async function ShopPage({ searchParams }) {
  const params = await searchParams;
  const category = params?.category || "All";
  const q = (params?.q || "").toLowerCase();
  const products = (await getProducts()).filter(p => (category === "All" || p.category === category) && p.name.toLowerCase().includes(q));
  return <><Header/><main className="container-wide py-14 min-h-[55vh]"><p className="eyebrow text-black/45">VELMORA / COLLECTION</p><h1 className="text-4xl font-light mt-3 mb-8">{category === "All" ? "All pieces" : category}</h1>
    <div className="flex flex-wrap gap-3 mb-9">{["All","Men","Women","Kids"].map(c=><a key={c} href={c==="All"?"/shop":`/shop?category=${c}`} className={`px-5 py-3 text-[10px] tracking-widest border ${category===c?"bg-ink text-white":"border-black/20"}`}>{c.toUpperCase()}</a>)}</div>
    {products.length ? <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10">{products.map(p=><ProductCard key={p.slug} product={p}/>)}</div> : <p className="py-20 text-center text-black/50">No products found in this collection yet.</p>}
  </main><Footer/></>;
}
