"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { Zap, Menu, X, LogOut, LayoutDashboard } from "lucide-react";

export default function Navbar() {
  const { user, userProfile, logout } = useAuth();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  const dashLink = userProfile?.role === "college" ? "/college" : "/student";
  if (!mounted) return null;
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      style={{ background: "rgba(8,12,20,0.8)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg,#7C3AED,#3B82F6)" }}>
            <Zap size={16} className="text-white" />
          </div>
          <span className="font-display text-xl font-bold text-white">QueueSense</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {!user ? (
            <>
              <Link href="/login" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Login</Link>
              <Link href="/signup">
                <button className="btn-primary" style={{ padding: "0.5rem 1.25rem", fontSize: "0.875rem" }}>Get Started</button>
              </Link>
            </>
          ) : (
            <>
              <Link href={dashLink} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium">
                <LayoutDashboard size={16} /> Dashboard
              </Link>
              <span className="text-slate-500 text-sm">
                {userProfile?.name || user.email}
                <span className="ml-2 badge badge-hackathon" style={{ fontSize: "0.65rem" }}>{userProfile?.role}</span>
              </span>
              <button onClick={handleLogout} className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition-colors text-sm font-medium">
                <LogOut size={16} /> Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-slate-400" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-4 pb-4 flex flex-col gap-4 px-2">
            {!user ? (
              <>
                <Link href="/login" className="text-slate-300 text-sm font-medium" onClick={() => setMobileOpen(false)}>Login</Link>
                <Link href="/signup" className="text-slate-300 text-sm font-medium" onClick={() => setMobileOpen(false)}>Sign Up</Link>
              </>
            ) : (
              <>
                <Link href={dashLink} className="text-slate-300 text-sm font-medium" onClick={() => setMobileOpen(false)}>Dashboard</Link>
                <button onClick={() => { handleLogout(); setMobileOpen(false); }} className="text-red-400 text-sm font-medium text-left">Logout</button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
