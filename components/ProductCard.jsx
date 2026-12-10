import Link from "next/link";
export default function ProductCard({ product }) {
  return <Link href={`/products/${product.slug}`} className="group">
    <div className="product-image relative">
      <img src={product.image || "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=800"} alt={product.name}/>
      {product.featured && <span className="absolute top-3 left-3 bg-white px-3 py-2 text-[9px] tracking-widest uppercase">Featured</span>}
    </div>
    <div className="pt-4 flex justify-between gap-3"><div><p className="text-[12px] tracking-wide">{product.name}</p><p className="text-[9px] text-black/45 uppercase tracking-widest mt-2">{product.category}</p></div><p className="text-[12px] whitespace-nowrap">Rs. {Number(product.price).toLocaleString("en-PK")}</p></div>
  </Link>;
}
