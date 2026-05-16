"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import EventFeed from "@/components/EventFeed";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, orderBy, query, limit } from "firebase/firestore";
import { Bell, Zap, Calendar, Users, TrendingUp, Loader2 } from "lucide-react";

export default function StudentDashboard() {
  const { user, userProfile, loading } = useAuth();
  const router = useRouter();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (!loading && !user) router.push("/login");
    if (!loading && userProfile?.role === "college") router.push("/college");
  }, [user, userProfile, loading, router]);

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, "notifications", user.uid, "items"),
      orderBy("createdAt", "desc"),
      limit(5)
    );
    const unsub = onSnapshot(q, (snap) => {
      setNotifications(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, [user]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-6 pb-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Student Dashboard</p>
              <h1 className="font-display text-4xl font-extrabold text-white">
                Hey, {userProfile?.name?.split(" ")[0] || "there"} 👋
              </h1>
              <p className="text-slate-400 mt-2">Discover and register for events happening around you</p>
            </div>

            {/* Notifications */}
            {notifications.length > 0 && (
              <div className="glass-card p-4 w-full md:w-80">
                <div className="flex items-center gap-2 mb-3">
                  <Bell size={16} className="text-purple-400" />
                  <span className="text-sm font-semibold text-white">Recent Notifications</span>
                  <span className="ml-auto badge badge-hackathon" style={{ fontSize: "0.65rem" }}>{notifications.length}</span>
                </div>
                <div className="flex flex-col gap-2">
                  {notifications.slice(0, 3).map((n) => (
                    <div key={n.id} className="text-xs text-slate-400 py-1.5 border-b border-white/5 last:border-0">
                      {n.message}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10"
        >
          {[
            { icon: Calendar,   label: "Events Today",   val: "12",  accent: "#7C3AED" },
            { icon: Zap,        label: "Live Events",    val: "4",   accent: "#3B82F6" },
            { icon: Users,      label: "Registered",     val: "3",   accent: "#06B6D4" },
            { icon: TrendingUp, label: "Trending",       val: "↑23%",accent: "#10B981" },
          ].map(({ icon: Icon, label, val, accent }) => (
            <div key={label} className="glass-card p-5 flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: `${accent}22` }}>
                <Icon size={18} style={{ color: accent }} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white font-display">{val}</p>
                <p className="text-slate-500 text-xs mt-0.5">{label}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Event Feed */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="flex items-center gap-3 mb-6">
            <h2 className="font-display text-2xl font-bold text-white">All Events</h2>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-green-400 text-xs font-medium">Live</span>
          </div>
          <EventFeed showRsvp={true} />
        </motion.div>
      </div>
    </div>
  );
}
