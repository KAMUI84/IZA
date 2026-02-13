import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const demo = Array.from({ length: 10 }).map((_, i) => ({
  id: i + 1,
  name: `Premium Product ${i + 1}`,
  price: (i + 1) * 2500,
  tag: i % 3 === 0 ? "Top" : i % 3 === 1 ? "New" : "Deal",
}));

export default function ProductGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
      {demo.map((p, i) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: i * 0.03 }}
        >
          <Link
            to={`/product/${p.id}`}
            className="glass rounded-3xl p-3 block hover:bg-white/10 transition"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] px-2 py-1 rounded-2xl bg-white/5 border border-white/10">
                {p.tag}
              </span>
              <button
                className="w-9 h-9 grid place-items-center rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
                onClick={(e) => e.preventDefault()}
                aria-label="Wishlist"
              >
                <Heart size={16} className="text-white/80" />
              </button>
            </div>

            <div className="rounded-3xl h-28 md:h-32 bg-gradient-to-br from-white/10 to-white/0 border border-white/10" />

            <div className="mt-3">
              <div className="font-bold text-sm md:text-base line-clamp-1">{p.name}</div>
              <div className="text-white/65 text-xs md:text-sm mt-1">
                {p.price.toLocaleString()} RWF
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
