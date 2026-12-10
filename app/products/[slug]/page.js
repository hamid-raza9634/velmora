"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import { useCart } from "../../../components/cart/CartProvider";

export default function ProductPage() {
  const { slug } = useParams();
  const [product,setProduct] = useState(null);
  const [size,setSize] = useState("");
  const [color,setColor] = useState("");
  const [message,setMessage] = useState("");
  const { add } = useCart();
  useEffect(()=>{ fetch(`/api/products?slug=${encodeURIComponent(slug)}`).then(r=>r.json()).then(d=>{setProduct(d.product || null);}).catch(()=>setProduct(null)); },[slug]);
  if(!product) return <><Header/><main className="container-wide py-24 text-center">Product not found or still loading. <a className="underline" href="/shop">Return to shop</a></main><Footer/></>;
  const sizes=[...new Set((product.variants||[]).map(v=>v.size))];
  const colors=[...new Set((product.variants||[]).map(v=>v.color))];
  return <><Header/><main className="container-wide py-12 grid md:grid-cols-2 gap-12"><div className="product-image"><img src={product.image} alt={product.name}/></div><div className="py-4"><p className="eyebrow text-black/45">{product.category} / VELMORA</p><h1 className="text-4xl font-light mt-4">{product.name}</h1><p className="text-lg mt-5">Rs. {Number(product.price).toLocaleString("en-PK")}</p><p className="text-sm text-black/60 leading-7 mt-7">{product.description || "A considered wardrobe essential, designed for everyday comfort and effortless style."}</p>
    <div className="mt-9"><p className="eyebrow mb-3">Select size</p><div className="flex gap-2 flex-wrap">{sizes.map(s=><button key={s} onClick={()=>setSize(s)} className={`border px-5 py-3 text-xs ${size===s?"bg-ink text-white":"border-black/20"}`}>{s}</button>)}</div></div>
    <div className="mt-7"><p className="eyebrow mb-3">Select color</p><div className="flex gap-2 flex-wrap">{colors.map(c=><button key={c} onClick={()=>setColor(c)} className={`border px-5 py-3 text-xs ${color===c?"bg-ink text-white":"border-black/20"}`}>{c}</button>)}</div></div>
    <button className="btn-dark mt-9 w-full" onClick={()=>{if(!size||!color){setMessage("Please select a size and color.");return;}add(product,size,color);setMessage("Added to your bag.");}}>ADD TO BAG</button><p className="text-xs mt-4 text-black/55">{message} Delivery Rs. 200 · Free above Rs. 5,000.</p>
  </div></main><Footer/></>;
}
