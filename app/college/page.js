"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import EventFeed from "@/components/EventFeed";
import EventForm from "@/components/EventForm";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, query, where, orderBy } from "firebase/firestore";
import { PlusCircle, BarChart3, Users, Calendar, ChevronDown, ChevronUp, Loader2 } from "lucide-react";

export default function CollegeDashboard() {
  const { user, userProfile, loading } = useAuth();
  const router = useRouter();
  const [myEvents, setMyEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    if (!loading && !user) router.push("/login");
    if (!loading && userProfile?.role === "student") router.push("/student");
  }, [user, userProfile, loading, router]);

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, "events"),
      where("collegeId", "==", user.uid),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setMyEvents(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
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

  const totalAttendees = myEvents.reduce((sum, e) => sum + (e.attendees?.length || 0), 0);

  return (
    <div className="min-h-screen pt-24 px-6 pb-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">College Admin Dashboard</p>
              <h1 className="font-display text-4xl font-extrabold text-white">{userProfile?.name || "College"}</h1>
              <p className="text-slate-400 mt-2">Manage your events and track registrations</p>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn-primary flex items-center gap-2 self-start"
              style={{ padding: "0.75rem 1.5rem" }}
            >
              <PlusCircle size={18} />
              {showForm ? "Hide Form" : "Create Event"}
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10"
        >
          {[
            { icon: Calendar,  label: "Events Created",    val: myEvents.length,    accent: "#7C3AED" },
            { icon: Users,     label: "Total Attendees",   val: totalAttendees,     accent: "#3B82F6" },
            { icon: BarChart3, label: "Avg. per Event",    val: myEvents.length ? (totalAttendees / myEvents.length).toFixed(1) : 0, accent: "#06B6D4" },
          ].map(({ icon: Icon, label, val, accent }) => (
            <div key={label} className="glass-card p-5 flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${accent}22` }}>
                <Icon size={18} style={{ color: accent }} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white font-display">{val}</p>
                <p className="text-slate-500 text-xs mt-0.5">{label}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Create Event Form */}
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mb-10 overflow-hidden">
            <EventForm onSuccess={() => setShowForm(false)} />
          </motion.div>
        )}

        {/* My Events */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h2 className="font-display text-2xl font-bold text-white mb-6">Your Events</h2>

          {myEvents.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <Calendar size={40} className="text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400 text-lg font-medium">No events yet</p>
              <p className="text-slate-600 text-sm mt-1">Click "Create Event" to get started</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {myEvents.map((event) => (
                <motion.div key={event.id} className="glass-card p-6"
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-display font-bold text-white text-lg">{event.title}</h3>
                        <span className={`badge badge-${event.type}`}>{event.type}</span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-slate-500 text-sm">
                        <span>📅 {event.date}</span>
                        <span>📍 {event.location}</span>
                        <span>👥 {event.attendees?.length || 0} registered</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedEvent(selectedEvent?.id === event.id ? null : event)}
                      className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
                    >
                      Attendees {selectedEvent?.id === event.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>

                  {selectedEvent?.id === event.id && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                      className="mt-4 pt-4 border-t border-white/5 overflow-hidden">
                      {event.attendees?.length ? (
                        <div className="flex flex-wrap gap-2">
                          {event.attendees.map((uid, i) => (
                            <span key={uid} className="px-3 py-1 rounded-xl text-xs text-slate-400"
                              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                              Student #{i + 1}: {uid.slice(0, 8)}…
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-slate-600 text-sm">No attendees yet</p>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
