"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useEvents } from "@/hooks/useEvents";
import EventCard from "./EventCard";
import { Search, Loader2 } from "lucide-react";

const TYPES = ["all", "hackathon", "workshop", "fest"];

export default function EventFeed({ collegeId, showFilters = true, showRsvp = true }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const { events, loading } = useEvents(filter);

  const filtered = events
    .filter((e) => !collegeId || e.collegeId === collegeId)
    .filter((e) =>
      !search ||
      e.title?.toLowerCase().includes(search.toLowerCase()) ||
      e.description?.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="flex flex-col gap-6">
      {showFilters && (
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events…"
              style={{ paddingLeft: "2.25rem" }}
            />
          </div>

          {/* Type filter pills */}
          <div className="flex gap-2 flex-wrap">
            {TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize ${
                  filter === t
                    ? "text-white"
                    : "text-slate-500 hover:text-slate-300"
                }`}
                style={{
                  background: filter === t
                    ? "linear-gradient(135deg,#7C3AED,#3B82F6)"
                    : "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 size={32} className="animate-spin text-purple-500" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-slate-500">
          <p className="text-lg">No events found</p>
          <p className="text-sm mt-1">Try a different filter or check back later</p>
        </div>
      ) : (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
        >
          <AnimatePresence>
            {filtered.map((event) => (
              <motion.div
                key={event.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <EventCard event={event} showRsvp={showRsvp} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
