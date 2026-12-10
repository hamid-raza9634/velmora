"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  useEffect(() => { try { setItems(JSON.parse(localStorage.getItem("velmora_cart") || "[]")); } catch { setItems([]); } }, []);
  useEffect(() => { localStorage.setItem("velmora_cart", JSON.stringify(items)); }, [items]);
  const add = (product, size, color) => setItems(old => {
    const key = `${product._id || product.slug}-${size}-${color}`;
    const found = old.find(x => x.key === key);
    if (found) return old.map(x => x.key === key ? { ...x, quantity: x.quantity + 1 } : x);
    return [...old, { key, productId: product._id, slug: product.slug, name: product.name, price: product.price, image: product.image, size, color, quantity: 1 }];
  });
  const remove = key => setItems(old => old.filter(x => x.key !== key));
  const change = (key, quantity) => setItems(old => old.map(x => x.key === key ? { ...x, quantity: Math.max(1, Math.min(10, quantity)) } : x));
  const value = useMemo(() => ({ items, add, remove, change, count: items.reduce((n, x) => n + x.quantity, 0), subtotal: items.reduce((n, x) => n + x.price * x.quantity, 0), clear: () => setItems([]) }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export const useCart = () => { const value = useContext(CartContext); if (!value) throw new Error("useCart must be used inside CartProvider"); return value; };
