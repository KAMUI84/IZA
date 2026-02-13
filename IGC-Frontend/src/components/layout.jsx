import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import BottomNav from "./BottomNav";
import { motion } from "framer-motion";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <motion.main
        className="flex-1 container pb-24 md:pb-10"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <Outlet />
      </motion.main>

      <BottomNav />
    </div>
  );
}
