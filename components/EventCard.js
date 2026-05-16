"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import { rsvpEvent } from "@/hooks/useEvents";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import toast from "react-hot-toast";
import { format } from "date-fns";

const TYPE_COLORS = {
  hackathon: { badge: "badge-hackathon", accent: "#7C3AED", glow: "rgba(124,58,237,0.15)" },
  workshop:  { badge: "badge-workshop",  accent: "#3B82F6", glow: "rgba(59,130,246,0.15)" },
  fest:      { badge: "badge-fest",      accent: "#06B6D4", glow: "rgba(6,182,212,0.15)"  },
  other:     { badge: "badge-other",     accent: "#64748B", glow: "rgba(100,116,139,0.15)"},
};

export default function EventCard({ event, showRsvp = true }) {
  const { user, userProfile } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const colors = TYPE_COLORS[event.type] || TYPE_COLORS.other;
  const isRsvpd = event.attendees?.includes(user?.uid);
  const attendeeCount = event.attendees?.length || 0;

  let dateStr = "";
  try {
    const d = event.date?.toDate ? event.date.toDate() : new Date(event.date);
    dateStr = format(d, "MMM d, yyyy");
  } catch { dateStr = event.date || ""; }

  const handleRsvp = async (e) => {
    e.stopPropagation();
    if (!user) { router.push("/login"); return; }
    if (userProfile?.role !== "student") { toast.error("Only students can RSVP"); return; }
    if (isRsvpd) { toast("Already registered!"); return; }
    setLoading(true);
    try {
      await rsvpEvent(event.id, user.uid);
      toast.success("🎉 RSVP Successful!");
    } catch { toast.error("Failed to RSVP"); }
    setLoading(false);
  };

  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: `0 20px 60px ${colors.glow}` }}
      transition={{ duration: 0.2 }}
      onClick={() => router.push(`/event/${event.id}`)}
      className="glass-card cursor-pointer p-6 flex flex-col gap-4 relative overflow-hidden"
      style={{ borderColor: isRsvpd ? colors.accent + "40" : undefined }}
    >
      {/* Accent top bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5"
        style={{ background: `linear-gradient(90deg, ${colors.accent}, transparent)` }} />

      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-bold text-white leading-tight line-clamp-2">{event.title}</h3>
        <span className={`badge ${colors.badge} shrink-0`}>{event.type}</span>
      </div>

      <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed">{event.description}</p>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <Calendar size={14} style={{ color: colors.accent }} />
          <span>{dateStr}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <MapPin size={14} style={{ color: colors.accent }} />
          <span className="line-clamp-1">{event.location}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <Users size={14} style={{ color: colors.accent }} />
          <span>{attendeeCount} registered</span>
        </div>
      </div>

      <div className="flex items-center gap-3 mt-auto pt-2 border-t border-white/5">
        {showRsvp && userProfile?.role === "student" && (
          <button
            onClick={handleRsvp}
            disabled={loading || isRsvpd}
            className="btn-primary flex-1 text-center"
            style={{
              padding: "0.6rem 1rem",
              fontSize: "0.85rem",
              background: isRsvpd
                ? "rgba(124,58,237,0.2)"
                : `linear-gradient(135deg, ${colors.accent}, #3B82F6)`,
              color: isRsvpd ? colors.accent : "white",
              border: isRsvpd ? `1px solid ${colors.accent}40` : "none",
            }}
          >
            {loading ? "..." : isRsvpd ? "✓ Registered" : "RSVP Now"}
          </button>
        )}
        <button
          onClick={(e) => { e.stopPropagation(); router.push(`/event/${event.id}`); }}
          className="flex items-center gap-1 text-slate-500 hover:text-white text-sm transition-colors ml-auto"
        >
          Details <ArrowRight size={14} />
        </button>
      </div>
    </motion.div>
  );
}
