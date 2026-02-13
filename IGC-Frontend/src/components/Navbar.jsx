// src/components/Navbar.jsx

import { Link, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import { Search, Sparkles, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

import SearchSuggest from "./SearchSuggest";
import CartDrawer from "./CartDrawer.jsx";
import { aiSuggestions, trendingSearches, products } from "../Data/mock"; // ✅ note: data is lowercase
import { useCart } from "../store/cart";

export default function Navbar() {
  const [q, setQ] = useState("");
  const [openSuggest, setOpenSuggest] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const navigate = useNavigate();
  const cart = useCart();

  const filteredSuggestions = useMemo(() => {
    const x = q.trim().toLowerCase();
    if (!x) return aiSuggestions;
    return aiSuggestions
      .concat(products.map((p) => p.name))
      .filter((s) => s.toLowerCase().includes(x));
  }, [q]);

  function onSubmit(e) {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    navigate(`/search?q=${encodeURIComponent(query)}`); // ✅ fixed
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="container py-3 flex items-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 font-extrabold tracking-tight"
          >
            <span className="grid place-items-center w-9 h-9 rounded-2xl bg-gradient-to-br from-sky-500 via-violet-500 to-fuchsia-500">
              <Sparkles size={18} />
            </span>
            <span className="text-lg md:text-xl">IWACU</span>
            <span className="hidden sm:inline text-white/60 font-semibold">
              Global Connect
            </span>
          </Link>

          <motion.form
            onSubmit={onSubmit}
            className="ml-auto flex-1 max-w-xl relative"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="glass rounded-2xl px-3 py-2 flex items-center gap-2">
              <Search className="text-white/60" size={18} />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onFocus={() => setOpenSuggest(true)}
                onBlur={() => setTimeout(() => setOpenSuggest(false), 150)}
                placeholder="Search products, sellers, categories…"
                className="bg-transparent outline-none w-full text-sm md:text-base placeholder:text-white/40"
              />
              <button
                className="btn-ghost px-3 py-2 text-sm hidden sm:inline-flex"
                type="submit"
              >
                Search
              </button>
            </div>

            {openSuggest && (
              <SearchSuggest
                q={q}
                suggestions={filteredSuggestions}
                trending={trendingSearches}
                onPick={(text) => {
                  setQ(text);
                  setOpenSuggest(false);
                  navigate(`/search?q=${encodeURIComponent(text)}`); // ✅ fixed
                }}
              />
            )}
          </motion.form>

          <div className="hidden md:flex items-center gap-2">
            <button className="btn-ghost" onClick={() => setCartOpen(true)}>
              <ShoppingCart size={18} />
              Cart
              {cart.count > 0 && (
                <span className="ml-1 text-xs px-2 py-0.5 rounded-full bg-white/10 border border-white/10">
                  {cart.count}
                </span>
              )}
            </button>

            <Link to="/login" className="btn-ghost">
              Login
            </Link>
            <Link to="/register" className="btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
      />
    </>
  );
}
