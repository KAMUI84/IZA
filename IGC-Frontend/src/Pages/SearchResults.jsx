import { useLocation } from "react-router-dom";
import { useMemo, useState } from "react";
import { products } from "../Data/mock";
import { motion } from "framer-motion";
import ProductGrid from "../components/ProductGrid";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function SearchResults() {
  const query = useQuery();
  const q = query.get("q") || "";

  const [sort, setSort] = useState("default");
  const [category, setCategory] = useState("all");

  const categories = useMemo(() => {
    return ["all", ...new Set(products.map(p => p.category))];
  }, []);

  const filtered = useMemo(() => {
    let result = products.filter(p =>
      p.name.toLowerCase().includes(q.toLowerCase())
    );

    if (category !== "all") {
      result = result.filter(p => p.category === category);
    }

    if (sort === "low") {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [q, sort, category]);

  return (
    <div className="space-y-6">
      <motion.div
        className="glass rounded-3xl p-6"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold">
          Search results for:
          <span className="text-sky-400"> "{q}"</span>
        </h1>

        <p className="text-white/60 mt-1">
          {filtered.length} product(s) found
        </p>

        <div className="flex flex-wrap gap-3 mt-4">
          <select
            className="input w-auto"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort by</option>
            <option value="low">Price: Low → High</option>
            <option value="high">Price: High → Low</option>
          </select>

          <select
            className="input w-auto"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map(c => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </motion.div>

      {filtered.length === 0 ? (
        <div className="glass rounded-3xl p-8 text-center text-white/70">
          No products found for "{q}"
        </div>
      ) : (
        <ProductGrid customProducts={filtered} />
      )}
    </div>
  );
}
