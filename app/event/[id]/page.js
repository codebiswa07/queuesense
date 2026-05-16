"use client";
import { use } from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { useEventLive, rsvpEvent } from "@/hooks/useEvents";
import { Calendar, MapPin, Users, ArrowLeft, Tag, Zap, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { format } from "date-fns";
import { db } from "@/lib/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import Link from "next/link";

const TYPE_COLORS = {
  hackathon: { accent: "#7C3AED", badge: "badge-hackathon", glow: "rgba(124,58,237,0.2)" },
  workshop:  { accent: "#3B82F6", badge: "badge-workshop",  glow: "rgba(59,130,246,0.2)"  },
  fest:      { accent: "#06B6D4", badge: "badge-fest",      glow: "rgba(6,182,212,0.2)"   },
  other:     { accent: "#64748B", badge: "badge-other",     glow: "rgba(100,116,139,0.2)" },
};

export default function EventDetailPage({ params }) {
  const { id } = use(params);
  const { user, userProfile } = useAuth();
  const router = useRouter();
  const { event, loading } = useEventLive(id);
  const [rsvpLoading, setRsvpLoading] = useState(false);

  const colors = TYPE_COLORS[event?.type] || TYPE_COLORS.other;
  const isRsvpd = event?.attendees?.includes(user?.uid);
  const attendeeCount = event?.attendees?.length || 0;

  let dateStr = "";
  try {
    const d = event?.date?.toDate ? event.date.toDate() : new Date(event?.date);
    dateStr = format(d, "EEEE, MMMM d, yyyy");
  } catch { dateStr = event?.date || ""; }

  const handleRsvp = async () => {
    if (!user) { router.push("/login"); return; }
    if (userProfile?.role !== "student") { toast.error("Only students can RSVP"); return; }
    if (isRsvpd) { toast("Already registered!"); return; }
    setRsvpLoading(true);
    try {
      await rsvpEvent(id, user.uid);
      // Notify the student
      await addDoc(collection(db, "notifications", user.uid, "items"), {
        message: `You RSVPd to: ${event.title}`,
        eventId: id,
        read: false,
        createdAt: serverTimestamp(),
      });
      toast.success("🎉 RSVP Successful! See you there.");
    } catch { toast.error("Failed to RSVP. Try again."); }
    setRsvpLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-purple-500" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-slate-400 text-xl">Event not found</p>
        <Link href="/student"><button className="btn-outline">Back to Events</button></Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-6 pb-16 grid-bg">
      {/* Glow */}
      <div className="fixed top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{ background: `radial-gradient(ellipse, ${colors.glow} 0%, transparent 70%)`, filter: "blur(40px)" }} />

      <div className="max-w-4xl mx-auto relative">
        {/* Back */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <button onClick={() => router.back()}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm mb-8">
            <ArrowLeft size={16} /> Back
          </button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main */}
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="glass-card p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1"
                style={{ background: `linear-gradient(90deg, ${colors.accent}, transparent)` }} />

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className={`badge ${colors.badge} text-sm`}>{event.type}</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-green-400 text-xs font-medium">Live Updates</span>
                </div>
              </div>

              <h1 className="font-display text-4xl font-extrabold text-white mb-4 leading-tight">{event.title}</h1>
              <p className="text-slate-400 leading-relaxed text-lg">{event.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/5">
                {[
                  { icon: Calendar, label: "Date",     val: dateStr },
                  { icon: MapPin,   label: "Location", val: event.location },
                  { icon: Tag,      label: "Type",     val: event.type },
                ].map(({ icon: Icon, label, val }) => (
                  <div key={label} className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-slate-500 text-xs font-medium uppercase tracking-wide">
                      <Icon size={13} style={{ color: colors.accent }} />{label}
                    </div>
                    <p className="text-white font-medium capitalize text-sm">{val}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Attendees live */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <Users size={18} style={{ color: colors.accent }} />
                <h2 className="font-display text-xl font-bold text-white">
                  {attendeeCount} Registered
                </h2>
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse ml-1" />
              </div>
              <div className="flex -space-x-2 flex-wrap gap-y-2">
                {Array.from({ length: Math.min(attendeeCount, 12) }).map((_, i) => (
                  <div key={i} className="w-9 h-9 rounded-full border-2 flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: `hsl(${(i * 67) % 360}, 70%, 40%)`, borderColor: "#080C14" }}>
                    S{i + 1}
                  </div>
                ))}
                {attendeeCount > 12 && (
                  <div className="w-9 h-9 rounded-full border-2 flex items-center justify-center text-xs text-slate-400"
                    style={{ background: "rgba(255,255,255,0.05)", borderColor: "#080C14" }}>
                    +{attendeeCount - 12}
                  </div>
                )}
              </div>
              {attendeeCount === 0 && <p className="text-slate-600 text-sm">Be the first to register!</p>}
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            {/* RSVP card */}
            <div className="glass-card p-6 flex flex-col gap-5"
              style={{ boxShadow: isRsvpd ? `0 0 40px ${colors.glow}` : undefined }}>
              <div className="text-center">
                <p className="text-4xl font-display font-extrabold text-white mb-1">{attendeeCount}</p>
                <p className="text-slate-500 text-sm">students registered</p>
              </div>

              {userProfile?.role === "student" ? (
                <button
                  onClick={handleRsvp}
                  disabled={rsvpLoading || isRsvpd}
                  className="btn-primary w-full flex items-center justify-center gap-2"
                  style={{
                    padding: "0.875rem",
                    background: isRsvpd
                      ? "rgba(124,58,237,0.2)"
                      : `linear-gradient(135deg, ${colors.accent}, #3B82F6)`,
                    color: isRsvpd ? colors.accent : "white",
                    border: isRsvpd ? `1px solid ${colors.accent}40` : "none",
                  }}
                >
                  <Zap size={18} />
                  {rsvpLoading ? "Registering…" : isRsvpd ? "✓ You're Registered!" : "RSVP Now"}
                </button>
              ) : !user ? (
                <Link href="/login" className="w-full">
                  <button className="btn-primary w-full" style={{ padding: "0.875rem" }}>Login to RSVP</button>
                </Link>
              ) : null}

              <p className="text-center text-slate-600 text-xs">Updates happen in real-time</p>
            </div>

            {/* Event info */}
            <div className="glass-card p-5 flex flex-col gap-3">
              <h3 className="text-white font-semibold text-sm">Event Info</h3>
              <div className="flex flex-col gap-2 text-sm text-slate-400">
                <div className="flex justify-between">
                  <span>Type</span><span className="text-slate-300 capitalize">{event.type}</span>
                </div>
                <div className="flex justify-between">
                  <span>Location</span><span className="text-slate-300">{event.location}</span>
                </div>
                <div className="flex justify-between">
                  <span>Spots</span><span className="text-slate-300">Open</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
