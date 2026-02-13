import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";

export default function CartDrawer({ open, onClose, cart }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/60 z-50"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed right-0 top-0 h-full w-full max-w-md z-50 glass p-4 md:p-5"
            initial={{ x: 420 }} animate={{ x: 0 }} exit={{ x: 420 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag size={18} className="text-white/80" />
                <h2 className="text-lg font-bold">Your Cart</h2>
                <span className="text-white/60 text-sm">({cart.count})</span>
              </div>
              <button className="btn-ghost px-3" onClick={onClose}><X size={18} /></button>
            </div>

            <div className="mt-4 space-y-3 overflow-auto max-h-[70vh] pr-1">
              {cart.items.length === 0 ? (
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-white/70">
                  Cart is empty. Add something 🙂
                </div>
              ) : cart.items.map(item => (
                <div key={item.id} className="rounded-2xl bg-white/5 border border-white/10 p-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-semibold truncate">{item.name}</div>
                    <div className="text-white/60 text-sm">{item.price.toLocaleString()} RWF</div>
                    <button onClick={() => cart.remove(item.id)} className="text-xs text-rose-300 hover:text-rose-200 mt-1">
                      Remove
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button className="btn-ghost w-10 h-10 px-0" onClick={() => cart.setQty(item.id, item.qty - 1)}>
                      <Minus size={16} />
                    </button>
                    <div className="w-8 text-center font-bold">{item.qty}</div>
                    <button className="btn-ghost w-10 h-10 px-0" onClick={() => cart.setQty(item.id, item.qty + 1)}>
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl bg-white/5 border border-white/10 p-4">
              <div className="flex items-center justify-between text-white/80">
                <span>Total</span>
                <span className="font-extrabold">{cart.total.toLocaleString()} RWF</span>
              </div>
              <button className="btn-primary w-full mt-3" disabled={cart.items.length === 0}>
                Checkout (Prototype)
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
