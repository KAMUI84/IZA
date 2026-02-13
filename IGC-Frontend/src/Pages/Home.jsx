import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import ProductGrid from "../components/ProductGrid";
import HeroShowcase from "../components/HeroShowcase";

export default function Home() {
  return (
    <>
    <div className="space-y-6">
      <motion.section
        className="glass rounded-3xl p-6 md:p-10 overflow-hidden relative"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-500/20 blur-3xl" />

        <div className="relative grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-white/5 border border-white/10 text-sm">
              <Sparkles size={16} className="text-white/80" />
              Smart shopping • Local + Global sellers
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
              Discover products with a modern,
              <span className="bg-gradient-to-r from-sky-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                {" "}AI-powered{" "}
              </span>
              experience.
            </h1>

            <p className="text-white/70 text-sm md:text-base max-w-xl">
              IWACU Global Connect helps buyers find what they love faster, supports sellers with a clean dashboard,
              and makes delivery coordination simple.
            </p>

            <div className="flex flex-wrap gap-2">
              <button className="btn-primary">
                Start Shopping <ArrowRight size={18} />
              </button>
              <button className="btn-ghost">Explore Categories</button>
            </div>
          </div>

          <motion.div
            className="glass rounded-3xl p-4 md:p-6"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.08 }}
          >
            <div className="grid grid-cols-2 gap-3">
              {["Trending", "New", "Top Rated", "Deals"].map((t, i) => (
                <motion.div
                  key={t}
                  className="rounded-2xl bg-white/5 border border-white/10 p-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.12 + i * 0.06 }}
                >
                  <div className="text-sm font-bold">{t}</div>
                  <div className="text-xs text-white/60 mt-1">Personalized picks</div>
                </motion.div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-white/5 border border-white/10 p-4 text-sm text-white/70">
              AI Search suggestions & “Recommended for you” will plug in here next.
            </div>
          </motion.div>
        </div>
      </motion.section>

      <section className="space-y-3">
        <div className="flex items-end justify-between">
          <h2 className="text-xl md:text-2xl font-bold">Featured products</h2>
          <button className="btn-ghost text-sm">View all</button>
        </div>
        <ProductGrid />
      </section>
    </div>
    <HeroShowcase />
    </>
  );
}
