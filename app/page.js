import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../lib/products";

export default async function HomePage() {
  const products = await getProducts();
  return <><Header/>
    <main>
      <section className="relative min-h-[590px] md:min-h-[680px] bg-[#d8d0c4] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=2000&q=85" alt="Modern fashion collection" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-black/25"/>
        <div className="relative container-wide min-h-[590px] md:min-h-[680px] flex items-end pb-20 md:pb-28 text-white">
          <div className="max-w-xl"><p className="eyebrow mb-5">The new season / 2026</p><h1 className="text-5xl md:text-7xl font-light leading-[1.02] tracking-tight">Wear your<br/><i>own story.</i></h1><p className="text-sm text-white/85 mt-6 max-w-sm leading-6">Elevated essentials. Effortless confidence. A new perspective on everyday style.</p><Link href="/shop" className="inline-flex mt-8 bg-white text-ink px-7 py-4 text-[10px] tracking-[.18em]">DISCOVER THE COLLECTION</Link></div>
        </div>
      </section>
      <section className="container-wide py-20">
        <div className="flex justify-between items-end mb-9"><div><p className="eyebrow text-black/45">Curated for every day</p><h2 className="text-3xl md:text-4xl mt-3 font-light">Explore collections</h2></div><Link href="/shop" className="text-[10px] tracking-widest border-b border-black pb-2">VIEW ALL</Link></div>
        <div className="grid md:grid-cols-3 gap-4">
          {[["Men","photo-1516257984-b1b4d707412e"],["Women","photo-1483985988355-763728e1935b"],["Kids","photo-1519238263530-99bdd11df2ea"]].map(([name,img])=><Link key={name} href={`/shop?category=${name}`} className="relative h-[390px] overflow-hidden group"><img className="w-full h-full object-cover transition duration-700 group-hover:scale-105" src={`https://images.unsplash.com/${img}?w=900&q=80`} alt={`${name} collection`}/><div className="absolute inset-0 bg-black/20"/><div className="absolute bottom-7 left-7 text-white"><p className="eyebrow">Discover</p><h3 className="text-3xl mt-2">{name}</h3><p className="text-[10px] tracking-widest mt-4 border-b border-white pb-2 inline-block">SHOP COLLECTION</p></div></Link>)}
        </div>
      </section>
      <section className="container-wide pb-10"><div className="mb-9"><p className="eyebrow text-black/45">Selected for you</p><h2 className="text-3xl md:text-4xl mt-3 font-light">Featured pieces</h2></div><div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-9">{products.slice(0,8).map(p=><ProductCard key={p.slug} product={p}/>)}</div></section>
      <section className="bg-[#e9e3da] py-20 text-center"><p className="eyebrow text-black/50">The VELMORA edit</p><h2 className="text-3xl md:text-5xl font-light mt-4">Less, but better.</h2><p className="text-sm text-black/60 mt-4">Pieces designed to move with you.</p><Link href="/shop" className="btn-dark mt-8">Explore all styles</Link></section>
    </main><Footer/></>;
}
