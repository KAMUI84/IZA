import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function YouMayAlsoLike({ items = [] }) {
  return (
    <div className="mt-8">
      <div className="flex items-end justify-between mb-3">
        <h3 className="text-lg md:text-xl font-bold">You may also like</h3>
        <span className="text-white/60 text-sm">{items.length} suggestions</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {items.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.03 }}
          >
            <Link to={`/product/${p.id}`} className="glass rounded-3xl p-3 block hover:bg-white/10 transition">
              <img
                src={p.images?.[0]}
                alt={p.name}
                className="w-full h-28 md:h-32 object-cover rounded-3xl border border-white/10"
              />
              <div className="mt-3">
                <div className="font-bold text-sm md:text-base line-clamp-1">{p.name}</div>
                <div className="text-white/65 text-xs md:text-sm mt-1">{p.price.toLocaleString()} RWF</div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
