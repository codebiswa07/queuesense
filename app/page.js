"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import EventFeed from "@/components/EventFeed";
import { Zap, Users, Bell, Shield, ArrowRight, Star } from "lucide-react";

const FEATURES = [
  { icon: Zap,    title: "Real-Time Events",       desc: "Events update instantly via Firestore listeners. No refresh needed." },
  { icon: Users,  title: "Instant RSVP",           desc: "One-click RSVP with live attendee count updates across all devices." },
  { icon: Bell,   title: "Live Notifications",     desc: "Get notified the moment a new event drops from your college." },
  { icon: Shield, title: "Role-Based Access",      desc: "Separate dashboards for students and college admins, secured by Firebase." },
];

export default function LandingPage() {
  const { user, userProfile } = useAuth();

  return (
    <div className="min-h-screen grid-bg">
      {/* ── HERO ── */}
      <section className="relative pt-36 pb-24 px-6 overflow-hidden">
        {/* Glow orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)", filter: "blur(40px)" }} />
        <div className="absolute top-40 right-1/4 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)", filter: "blur(40px)" }} />

        <div className="max-w-5xl mx-auto text-center relative">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6"
              style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)", color: "#A78BFA" }}>
              <Star size={12} /> Now live — Real-Time Event Discovery
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl font-extrabold leading-tight mb-6"
          >
            Discover Events.<br />
            <span className="gradient-text">Register Instantly.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            QueueSense connects students with college events in real-time. Hackathons, workshops, fests — all in one place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            {user ? (
              <Link href={userProfile?.role === "college" ? "/college" : "/student"}>
                <button className="btn-primary flex items-center gap-2 text-lg" style={{ padding: "0.875rem 2rem" }}>
                  Go to Dashboard <ArrowRight size={18} />
                </button>
              </Link>
            ) : (
              <>
                <Link href="/signup">
                  <button className="btn-primary flex items-center gap-2 text-lg" style={{ padding: "0.875rem 2rem" }}>
                    Get Started Free <ArrowRight size={18} />
                  </button>
                </Link>
                <Link href="/login">
                  <button className="btn-outline text-lg" style={{ padding: "0.875rem 2rem" }}>Login</button>
                </Link>
              </>
            )}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            className="mt-16 flex flex-wrap justify-center gap-8"
          >
            {[["500+","Events Hosted"],["10K+","Students"],["200+","Colleges"],["99%","Uptime"]].map(([n,l]) => (
              <div key={l} className="text-center">
                <p className="font-display text-3xl font-extrabold gradient-text">{n}</p>
                <p className="text-slate-500 text-sm mt-1">{l}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-4xl font-extrabold text-white mb-4">Why QueueSense?</h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">Built for speed, designed for students. Real-time everything.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-card p-6 flex flex-col gap-4"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg,#7C3AED22,#3B82F622)", border: "1px solid rgba(124,58,237,0.2)" }}>
                  <Icon size={22} style={{ color: "#7C3AED" }} />
                </div>
                <h3 className="font-display text-lg font-bold text-white">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LIVE EVENT PREVIEW ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="badge badge-hackathon mb-4">Live Preview</span>
            <h2 className="font-display text-4xl font-extrabold text-white mb-4">Events Happening Now</h2>
            <p className="text-slate-400">Real-time data pulled from Firestore</p>
          </motion.div>
          <EventFeed showRsvp={false} />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="glass-card neon-border p-12 text-center"
            style={{ boxShadow: "0 0 80px rgba(124,58,237,0.15)" }}
          >
            <h2 className="font-display text-4xl font-extrabold text-white mb-4">Ready to dive in?</h2>
            <p className="text-slate-400 mb-8 text-lg">Join thousands of students discovering real-time events on QueueSense.</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/signup">
                <button className="btn-primary flex items-center gap-2" style={{ padding: "0.875rem 2rem" }}>
                  Create Free Account <ArrowRight size={18} />
                </button>
              </Link>
              <Link href="/login">
                <button className="btn-outline" style={{ padding: "0.875rem 2rem" }}>Login</button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center text-slate-600 text-sm border-t border-white/5">
        © 2025 QueueSense. Built with Next.js & Firebase. All rights reserved.
      </footer>
    </div>
  );
}
