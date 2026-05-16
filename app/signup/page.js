"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Zap, Mail, Lock, User, GraduationCap, Building2 } from "lucide-react";
import toast from "react-hot-toast";

export default function SignupPage() {
  const { signup } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) { toast.error("Password must be at least 6 characters"); return; }
    setLoading(true);
    try {
      await signup(form.email, form.password, form.name, form.role);
      toast.success("Account created! Verification email sent 📧\n Check mail in your SPAM folder or UPDATE section");
      router.push(form.role === "college" ? "/college" : "/student");
    } catch (err) {
      if (err.code === "auth/email-already-in-use") toast.error("Email already in use");
      else toast.error(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-20 pb-10 grid-bg">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(59,130,246,0.08) 0%, transparent 70%)" }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="w-full max-w-md glass-card p-8"
        style={{ boxShadow: "0 25px 80px rgba(0,0,0,0.5)" }}
      >
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ background: "linear-gradient(135deg,#7C3AED,#3B82F6)" }}>
            <Zap size={26} className="text-white" />
          </div>
          <h1 className="font-display text-3xl font-extrabold text-white mb-2">Create Account</h1>
          <p className="text-slate-400 text-sm">Join QueueSense today — it&apos;s free</p>
        </div>

        {/* Role selector */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {[
            { val: "student", label: "Student", Icon: GraduationCap },
            { val: "college", label: "College Admin", Icon: Building2 },
          ].map(({ val, label, Icon }) => (
            <button
              key={val} type="button" onClick={() => set("role", val)}
              className="p-4 rounded-xl flex flex-col items-center gap-2 transition-all"
              style={{
                background: form.role === val ? "rgba(124,58,237,0.15)" : "rgba(255,255,255,0.03)",
                border: form.role === val ? "1px solid rgba(124,58,237,0.5)" : "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <Icon size={22} style={{ color: form.role === val ? "#7C3AED" : "#64748B" }} />
              <span className="text-sm font-medium" style={{ color: form.role === val ? "#A78BFA" : "#64748B" }}>{label}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-slate-400 text-sm font-medium">Full Name</label>
            <div className="relative">
              <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input value={form.name} onChange={(e) => set("name", e.target.value)}
                placeholder="Your name" required style={{ paddingLeft: "2.25rem" }} />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-slate-400 text-sm font-medium">Email</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)}
                placeholder="you@college.edu" required style={{ paddingLeft: "2.25rem" }} />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-slate-400 text-sm font-medium">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input type="password" value={form.password} onChange={(e) => set("password", e.target.value)}
                placeholder="Min 6 characters" required minLength={6} style={{ paddingLeft: "2.25rem" }} />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary mt-2" style={{ width: "100%", padding: "0.875rem" }}>
            {loading ? "Creating account…" : "Create Account"}
          </button>
        </form>

        <p className="text-center text-slate-500 text-sm mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-purple-400 hover:text-purple-300 font-medium transition-colors">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}
