import { NavLink } from "react-router-dom";
import { Home, ShoppingCart, User, Store } from "lucide-react";

const tabs = [
  { to: "/", label: "Home", icon: Home },
  { to: "/cart", label: "Cart", icon: ShoppingCart },
  { to: "/seller", label: "Seller", icon: Store },
  { to: "/login", label: "Account", icon: User },
];

export default function BottomNav() {
  return (
    <nav className="md:hidden fixed bottom-3 left-0 right-0 z-50">
      <div className="container">
        <div className="glass rounded-2xl px-2 py-2 flex items-center justify-between">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <NavLink
                key={t.to}
                to={t.to}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center w-full py-2 rounded-2xl transition ${
                    isActive ? "bg-white/10" : "opacity-80"
                  }`
                }
              >
                <Icon size={18} />
                <span className="text-[11px] mt-1">{t.label}</span>
              </NavLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
