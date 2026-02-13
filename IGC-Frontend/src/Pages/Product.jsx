import { useParams } from "react-router-dom";
import { products } from "../Data/mock.jsx";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useCart } from "../store/cart";
import YouMayAlsoLike from "../components/YouMayAlsoLike.jsx";

export default function Product() {
const recommendations = useMemo(() => {
  const sameCategory = products.filter(p => p.id !== product.id && p.category === product.category);
  const fallback = products.filter(p => p.id !== product.id && p.category !== product.category);
  return [...sameCategory, ...fallback].slice(0, 8);
}, [product]);

  const { id } = useParams();
  const cart = useCart();
  const product = useMemo(() => products.find(p => String(p.id) === String(id)), [id]);
  const [active, setActive] = useState(0);

  if (!product) {
    return <div className="glass rounded-3xl p-6">Product not found</div>;
  }

  return (
    <div className="grid md:grid-cols-2 gap-5">
      <div className="glass rounded-3xl p-4">
        <img
          src={product.images[active]}
          alt={product.name}
          className="w-full h-[320px] object-cover rounded-3xl border border-white/10"
        />
        <div className="grid grid-cols-3 gap-2 mt-3">
          {product.images.map((src, i) => (
            <button key={src} onClick={() => setActive(i)} className={`rounded-2xl border ${i===active ? "border-white/30" : "border-white/10"} overflow-hidden`}>
              <img src={src} alt="" className="w-full h-20 object-cover opacity-90 hover:opacity-100 transition" />
            </button>
          ))}
        </div>
      </div>

      <motion.div className="glass rounded-3xl p-6"
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs px-2 py-1 rounded-2xl bg-white/5 border border-white/10">{product.tag}</span>
          <div className="flex items-center gap-1 text-white/70">
            <Star size={16} /> {product.rating}
          </div>
        </div>

        <h1 className="text-2xl md:text-3xl font-extrabold mt-3">{product.name}</h1>
        <div className="text-white/60 mt-2">Seller: <span className="text-white/85 font-semibold">{product.seller}</span></div>

        <div className="mt-4 text-3xl font-extrabold">
          {product.price.toLocaleString()} <span className="text-base text-white/60">RWF</span>
        </div>

        <p className="text-white/70 mt-4">
          Prototype description: high quality product with fast delivery options and secure checkout.
        </p>

        <div className="mt-5 flex gap-2">
          <button
            className="btn-primary flex-1"
            onClick={() => cart.add(product)}
          >
            Add to cart
          </button>
          <button className="btn-ghost">Wishlist</button>
        </div>

        <div className="mt-4 rounded-2xl bg-white/5 border border-white/10 p-4 text-sm text-white/70">
          Checkout + delivery tracking will connect to backend later — this is the clickable prototype.
        </div>
      </motion.div>
      <YouMayAlsoLike items={recommendations} />
    </div>
  );
}
