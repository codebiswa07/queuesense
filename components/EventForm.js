"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { createEvent } from "@/hooks/useEvents";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp, query, where, getDocs } from "firebase/firestore";
import { PlusCircle } from "lucide-react";

export default function EventForm({ onSuccess }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "", description: "", date: "", location: "", type: "hackathon",
  });

  const set = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.date || !form.location) {
      toast.error("Please fill all required fields"); return;
    }
    setLoading(true);
    try {
      const eventId = await createEvent({ ...form, collegeId: user.uid });

      // Notify all students
      try {
        const usersSnap = await getDocs(query(collection(db, "users"), where("role", "==", "student")));
        const notifPromises = usersSnap.docs.map((u) =>
          addDoc(collection(db, "notifications", u.id, "items"), {
            message: `New event: ${form.title}`,
            eventId,
            read: false,
            createdAt: serverTimestamp(),
          })
        );
        await Promise.all(notifPromises);
      } catch { /* notification errors non-fatal */ }

      toast.success("🎉 Event created successfully!");
      setForm({ title: "", description: "", date: "", location: "", type: "hackathon" });
      onSuccess?.();
    } catch (err) {
      toast.error("Failed to create event");
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="glass-card p-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "linear-gradient(135deg,#7C3AED,#3B82F6)" }}>
          <PlusCircle size={20} className="text-white" />
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-white">Create Event</h2>
          <p className="text-slate-500 text-sm">Fill in the details below</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-slate-400 text-sm font-medium">Event Title *</label>
            <input value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. HackFest 2025" required />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-slate-400 text-sm font-medium">Event Type *</label>
            <select value={form.type} onChange={(e) => set("type", e.target.value)}>
              <option value="hackathon">Hackathon</option>
              <option value="workshop">Workshop</option>
              <option value="fest">Fest</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-slate-400 text-sm font-medium">Description</label>
          <textarea value={form.description} onChange={(e) => set("description", e.target.value)}
            placeholder="Describe your event…" rows={4} style={{ resize: "vertical" }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-slate-400 text-sm font-medium">Date *</label>
            <input type="date" value={form.date} onChange={(e) => set("date", e.target.value)} required
              style={{ colorScheme: "dark" }} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-slate-400 text-sm font-medium">Location *</label>
            <input value={form.location} onChange={(e) => set("location", e.target.value)} placeholder="Campus / Online" required />
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary mt-2" style={{ width: "100%" }}>
          {loading ? "Creating…" : "Create Event"}
        </button>
      </form>
    </motion.div>
  );
}
