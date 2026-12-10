"use client";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useCart } from "../../components/cart/CartProvider";
import Link from "next/link";
export default function CartPage(){
 const {items,subtotal,remove,change}=useCart(); const shipping=subtotal>=5000||subtotal===0?0:200;
 return <><Header/><main className="container-wide py-14 min-h-[55vh]"><p className="eyebrow text-black/45">YOUR SELECTION</p><h1 className="text-4xl font-light mt-3 mb-10">Shopping bag</h1>
 {items.length===0?<div className="py-16 text-center"><p className="text-black/50 mb-6">Your bag is currently empty.</p><Link href="/shop" className="btn-dark">Continue shopping</Link></div>:<div className="grid lg:grid-cols-[1fr_340px] gap-12"><div className="grid gap-6">{items.map(item=><div key={item.key} className="flex gap-5 border-b border-black/10 pb-6"><img src={item.image} alt={item.name} className="w-24 h-28 object-cover bg-[#eeeae4]"/><div className="flex-1"><p>{item.name}</p><p className="text-xs text-black/50 mt-2">{item.size} / {item.color}</p><p className="text-sm mt-3">Rs. {item.price.toLocaleString("en-PK")}</p><div className="flex items-center gap-3 mt-3"><button onClick={()=>change(item.key,item.quantity-1)}>-</button><span>{item.quantity}</span><button onClick={()=>change(item.key,item.quantity+1)}>+</button><button className="text-xs underline ml-3" onClick={()=>remove(item.key)}>Remove</button></div></div></div>)}</div>
 <aside className="bg-[#f0ede8] p-7 h-fit"><h2 className="text-xl">Order summary</h2><div className="flex justify-between mt-8 text-sm"><span>Subtotal</span><span>Rs. {subtotal.toLocaleString("en-PK")}</span></div><div className="flex justify-between mt-4 text-sm"><span>Delivery</span><span>{shipping===0?"FREE":`Rs. ${shipping}`}</span></div><div className="border-t border-black/15 mt-6 pt-5 flex justify-between"><b>Total</b><b>Rs. {(subtotal+shipping).toLocaleString("en-PK")}</b></div><Link href="/checkout" className="btn-dark w-full mt-7">Proceed to checkout</Link><p className="text-[10px] text-black/50 mt-4">Free delivery on orders of Rs. 5,000 or more.</p></aside></div>}
 </main><Footer/></>;
}
