"use client";
import Link from "next/link";
import { ShoppingBag, Search, Menu } from "lucide-react";
import { useCart } from "./cart/CartProvider";

export default function Header() {
  const { count } = useCart();
  return <>
    <div className="bg-ink text-white text-center py-2 text-[9px] tracking-[.2em] uppercase">Complimentary delivery on orders above Rs. 5,000</div>
    <header className="bg-paper border-b border-black/10 sticky top-0 z-40">
      <div className="container-wide h-[78px] flex items-center justify-between">
        <button className="md:hidden" aria-label="Menu"><Menu size={21}/></button>
        <nav className="hidden md:flex gap-7 text-[10px] tracking-[.16em] uppercase">
          <Link href="/shop?category=Men">Men</Link><Link href="/shop?category=Women">Women</Link><Link href="/shop?category=Kids">Kids</Link><Link href="/shop">Collections</Link>
        </nav>
        <Link href="/" className="absolute left-1/2 -translate-x-1/2 text-center">
          <span className="block text-[24px] md:text-[28px] tracking-[.22em] font-semibold">VELMORA</span>
          <span className="block text-[8px] tracking-[.42em] mt-[-2px]">PREMIUM WEAR</span>
        </Link>
        <div className="flex items-center gap-5">
          <Link href="/shop" aria-label="Search"><Search size={18}/></Link>
          <Link href="/cart" aria-label="Shopping bag" className="relative"><ShoppingBag size={19}/><span className="absolute -right-2 -top-2 bg-ink text-white rounded-full w-4 h-4 text-[9px] grid place-items-center">{count}</span></Link>
        </div>
      </div>
    </header>
  </>;
}
