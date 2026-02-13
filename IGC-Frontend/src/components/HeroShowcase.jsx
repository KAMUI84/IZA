import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "../Data/mock";

export default function HeroShowcase() {
  const featured = useMemo(() => products.slice(0, 6), []);
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % featured.length), 3500);
    return () => clearInterval(t);
  }, [featured.length]);

  const item = featured[i];

  return (
    <div className="glass rounded-3xl p-4 md:p-6 overflow-hidden relative">
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-500/20 blur-3xl" />

      <div className="relative grid md:grid-cols-2 gap-5 items-center">
        <div>
          <div className="text-white/60 text-sm">Featured showcase</div>
          <h2 className="text-2xl md:text-3xl font-extrabold mt-1">{item.name}</h2>
          <p className="text-white/70 mt-2 text-sm md:text-base">
            Discover trending items with smooth animated previews.
          </p>
          <div className="mt-4 text-xl font-extrabold">
            {item.price.toLocaleString()} <span className="text-white/60 text-sm">RWF</span>
          </div>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.img
              key={item.images?.[0] || item.id}
              src={item.images?.[0]}
              alt={item.name}
              className="w-full h-56 md:h-72 object-cover rounded-3xl border border-white/10"
              initial={{ opacity: 0, x: 30, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -30, scale: 0.98 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          </AnimatePresence>

          <div className="mt-3 flex gap-2 justify-center">
            {featured.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                className={`h-2.5 rounded-full transition ${
                  idx === i ? "w-8 bg-white/70" : "w-2.5 bg-white/20 hover:bg-white/35"
                }`}
                aria-label={`Show item ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
