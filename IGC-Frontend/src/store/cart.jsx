import { useEffect, useMemo, useState } from "react";

const KEY = "iwacu_cart_v1";

export function useCart() {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
    catch { return []; }
  });

  useEffect(() => localStorage.setItem(KEY, JSON.stringify(items)), [items]);

  const count = useMemo(() => items.reduce((a, b) => a + b.qty, 0), [items]);
  const total = useMemo(() => items.reduce((a, b) => a + b.qty * b.price, 0), [items]);

  function add(product) {
    setItems(prev => {
      const found = prev.find(x => x.id === product.id);
      if (found) return prev.map(x => x.id === product.id ? { ...x, qty: x.qty + 1 } : x);
      return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1 }];
    });
  }

  function remove(id) {
    setItems(prev => prev.filter(x => x.id !== id));
  }

  function setQty(id, qty) {
    setItems(prev => prev.map(x => x.id === id ? { ...x, qty: Math.max(1, qty) } : x));
  }

  function clear() {
    setItems([]);
  }

  return { items, count, total, add, remove, setQty, clear };
}
