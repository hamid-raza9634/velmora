import Link from "next/link";
export default function Footer() {
  return <footer className="bg-[#171717] text-white mt-24">
    <div className="container-wide py-16 grid md:grid-cols-4 gap-10">
      <div className="md:col-span-2"><div className="text-2xl tracking-[.2em]">VELMORA</div><div className="text-[9px] tracking-[.4em] mt-1">PREMIUM WEAR</div><p className="text-white/55 text-sm max-w-sm mt-6 leading-7">Thoughtful essentials and modern silhouettes. Discover your everyday expression of style.</p></div>
      <div><p className="eyebrow mb-5">Explore</p><div className="grid gap-3 text-sm text-white/65"><Link href="/shop?category=Men">Men</Link><Link href="/shop?category=Women">Women</Link><Link href="/shop?category=Kids">Kids</Link><Link href="/shop">All collections</Link></div></div>
      <div><p className="eyebrow mb-5">Customer care</p><div className="grid gap-3 text-sm text-white/65"><a href="mailto:hamid.webdevv@gmail.com">Contact us</a><span>Shipping: Rs. 200</span><span>7-day return window</span><Link href="/admin">Admin</Link></div></div>
    </div>
    <div className="border-t border-white/15 py-5 text-center text-[9px] tracking-[.15em] text-white/45">© {new Date().getFullYear()} VELMORA PREMIUM WEAR. ALL RIGHTS RESERVED.</div>
  </footer>;
}
