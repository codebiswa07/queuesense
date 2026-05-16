"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import EventFeed from "@/components/EventFeed";
import { Zap, Users, Bell, Shield, ArrowRight, Star, Check } from "lucide-react";
import FirebaseTest from "@/components/FirebaseTest";


/* ─── Design tokens (all inline – no custom CSS class dependency) ─── */
const T = {
  bg:         "#080C14",
  bgCard:     "rgba(255,255,255,0.045)",
  bgCard2:    "rgba(255,255,255,0.07)",
  border:     "1px solid rgba(255,255,255,0.08)",
  borderGlow: "1px solid rgba(124,58,237,0.4)",
  purple:     "#7C3AED",
  blue:       "#3B82F6",
  cyan:       "#06B6D4",
  textPrimary:"#F1F5F9",
  textMuted:  "#64748B",
  textSub:    "#94A3B8",
  fontBody:   "'DM Sans', system-ui, sans-serif",
  fontDisplay:"'Syne', system-ui, sans-serif",
  radius:     "16px",
  radiusSm:   "12px",
};

const grad = "linear-gradient(135deg,#7C3AED,#3B82F6)";
const gradText = {
  background: "linear-gradient(135deg,#7C3AED,#3B82F6,#06B6D4)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

/* ─── Reusable glass card style ─── */
const glassCard = (extra = {}) => ({
  background: T.bgCard,
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  border: T.border,
  borderRadius: T.radius,
  ...extra,
});

/* ─── Data ─── */
const FEATURES = [
  { Icon: Zap,    title: "Real-Time Events",   desc: "Events push instantly via Firestore onSnapshot — no polling, no refresh needed.",          accent: "#7C3AED" },
  { Icon: Users,  title: "One-Click RSVP",     desc: "Students register in a single tap. Attendee count reflects across every device, live.",     accent: "#3B82F6" },
  { Icon: Bell,   title: "Live Notifications", desc: "Students are alerted the moment a college posts a new event.",                              accent: "#06B6D4" },
  { Icon: Shield, title: "Role-Based Access",  desc: "Separate, protected dashboards for students and college admins via Firebase Auth.",         accent: "#10B981" },
];

const STEPS = [
  { n: "01", title: "Create Account",  desc: "Sign up as a Student or College Admin. Role selection baked into signup.",     accent: "#7C3AED" },
  { n: "02", title: "Post or Browse",  desc: "Colleges post events instantly. Students see them appear in real-time.",        accent: "#3B82F6" },
  { n: "03", title: "RSVP & Connect", desc: "One click to register. Watch attendee count tick up live on every screen.",     accent: "#06B6D4" },
];

const STATS = [
  { n: "500+", l: "Events Hosted" },
  { n: "10K+", l: "Students" },
  { n: "200+", l: "Colleges" },
  { n: "99%",  l: "Uptime" },
];

const TESTIMONIALS = [
  { name: "Priya Sharma",    role: "Student — IIT Delhi",      quote: "RSVPd to 4 hackathons in a minute. Game changer.",         initials: "PS", hue: 262 },
  { name: "Dr. Ravi Menon",  role: "Admin — BITS Pilani",      quote: "We posted our fest and 300 students registered overnight.", initials: "RM", hue: 220 },
  { name: "Ananya Das",      role: "Student — NIT Bhopal",     quote: "The live attendee count actually makes events feel real.",  initials: "AD", hue: 185 },
];

/* ─── Sub-components ─── */
function GlowOrb({ style }) {
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        pointerEvents: "none",
        borderRadius: "50%",
        filter: "blur(72px)",
        zIndex: 0,
        ...style,
      }}
    />
  );
}

function SectionLabel({ children }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "4px 14px",
        borderRadius: 9999,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        background: "rgba(124,58,237,0.15)",
        border: "1px solid rgba(124,58,237,0.3)",
        color: "#A78BFA",
        fontFamily: T.fontBody,
        marginBottom: 16,
      }}
    >
      {children}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
export default function LandingPage() {
  const { user, userProfile } = useAuth();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: T.bg,
        backgroundImage:
          "linear-gradient(rgba(124,58,237,0.045) 1px,transparent 1px),linear-gradient(90deg,rgba(124,58,237,0.045) 1px,transparent 1px)",
        backgroundSize: "72px 72px",
        fontFamily: T.fontBody,
        color: T.textPrimary,
        overflowX: "hidden",
      }}
    >

      {/* ══════════ HERO ══════════ */}
      <section
        style={{
          position: "relative",
          paddingTop: 140,
          paddingBottom: 100,
          paddingLeft: 24,
          paddingRight: 24,
          overflow: "hidden",
          isolation: "isolate",
        }}
      >
        <GlowOrb style={{ width: 480, height: 480, top: 0,   left: "10%",  background: "radial-gradient(circle,rgba(124,58,237,0.22),transparent 70%)" }} />
        <GlowOrb style={{ width: 400, height: 400, top: 60,  right: "8%",  background: "radial-gradient(circle,rgba(59,130,246,0.16),transparent 70%)" }} />
        <GlowOrb style={{ width: 300, height: 300, bottom: 0, left: "40%", background: "radial-gradient(circle,rgba(6,182,212,0.1),transparent 70%)"  }} />

        <div style={{ maxWidth: 860, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>

          {/* Badge */}
          <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <SectionLabel>
              <Star size={11} aria-hidden />
              Now live — Real-Time Event Discovery
            </SectionLabel>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            style={{
              fontFamily: T.fontDisplay,
              fontSize: "clamp(2.6rem, 7vw, 5rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              color: T.textPrimary,
              marginBottom: 24,
            }}
          >
            Discover Events.{" "}
            <br />
            <span style={gradText}>Register Instantly.</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            style={{
              color: T.textSub,
              fontSize: "1.15rem",
              maxWidth: 560,
              margin: "0 auto 40px",
              lineHeight: 1.75,
            }}
          >
            QueueSense connects students with college events in real-time.
            Hackathons, workshops, fests — all in one live-updated feed.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}
          >
            {user ? (
              <Link href={userProfile?.role === "college" ? "/college" : "/student"}>
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    background: grad,
                    color: "#fff",
                    border: "none",
                    borderRadius: T.radiusSm,
                    padding: "14px 28px",
                    fontSize: "1rem",
                    fontWeight: 600,
                    fontFamily: T.fontBody,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    boxShadow: "0 0 40px rgba(124,58,237,0.35)",
                  }}
                >
                  Go to Dashboard <ArrowRight size={18} />
                </motion.button>
              </Link>
            ) : (
              <>
                <Link href="/signup">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      background: grad,
                      color: "#fff",
                      border: "none",
                      borderRadius: T.radiusSm,
                      padding: "14px 28px",
                      fontSize: "1rem",
                      fontWeight: 600,
                      fontFamily: T.fontBody,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      boxShadow: "0 0 40px rgba(124,58,237,0.35)",
                    }}
                  >
                    Get Started Free <ArrowRight size={18} />
                  </motion.button>
                </Link>
                <Link href="/login">
                  <motion.button
                    whileHover={{ scale: 1.03, borderColor: T.purple }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      background: "transparent",
                      color: T.textPrimary,
                      border: T.border,
                      borderRadius: T.radiusSm,
                      padding: "14px 28px",
                      fontSize: "1rem",
                      fontWeight: 600,
                      fontFamily: T.fontBody,
                      cursor: "pointer",
                    }}
                  >
                    Login
                  </motion.button>
                </Link>
              </>
            )}
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            style={{
              marginTop: 64,
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "12px 40px",
            }}
          >
            {STATS.map(({ n, l }) => (
              <div key={l} style={{ textAlign: "center" }}>
                <p
                  style={{
                    ...gradText,
                    fontFamily: T.fontDisplay,
                    fontSize: "2rem",
                    fontWeight: 800,
                    lineHeight: 1,
                    marginBottom: 4,
                  }}
                >
                  {n}
                </p>
                <p style={{ color: T.textMuted, fontSize: "0.8rem" }}>{l}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══════════ FEATURES ══════════ */}
      <section style={{ padding: "80px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <SectionLabel>Features</SectionLabel>
          <h2
            style={{
              fontFamily: T.fontDisplay,
              fontSize: "clamp(1.9rem,4vw,2.75rem)",
              fontWeight: 800,
              color: T.textPrimary,
              marginBottom: 14,
            }}
          >
            Why QueueSense?
          </h2>
          <p style={{ color: T.textSub, fontSize: "1.05rem", maxWidth: 480, margin: "0 auto" }}>
            Built for speed, designed for students. Real-time everything.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
            gap: 20,
          }}
        >
          {FEATURES.map(({ Icon, title, desc, accent }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.09 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              style={glassCard({ padding: "28px 24px" })}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: `${accent}18`,
                  border: `1px solid ${accent}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 20,
                }}
              >
                <Icon size={22} style={{ color: accent }} aria-hidden />
              </div>
              <h3
                style={{
                  fontFamily: T.fontDisplay,
                  fontSize: "1.05rem",
                  fontWeight: 700,
                  color: T.textPrimary,
                  marginBottom: 10,
                }}
              >
                {title}
              </h3>
              <p style={{ color: T.textSub, fontSize: "0.875rem", lineHeight: 1.7 }}>{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════ HOW IT WORKS ══════════ */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: 56 }}
          >
            <SectionLabel>How it works</SectionLabel>
            <h2
              style={{
                fontFamily: T.fontDisplay,
                fontSize: "clamp(1.9rem,4vw,2.75rem)",
                fontWeight: 800,
                color: T.textPrimary,
                marginBottom: 14,
              }}
            >
              Up and running in 3 steps
            </h2>
            <p style={{ color: T.textSub, fontSize: "1.05rem" }}>
              No configuration, no waiting. Just sign up and go.
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
              gap: 20,
              position: "relative",
            }}
          >
            {STEPS.map(({ n, title, desc, accent }, i) => (
              <motion.div
                key={n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                style={glassCard({
                  padding: "32px 28px",
                  position: "relative",
                  overflow: "hidden",
                })}
              >
                {/* top accent line */}
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: `linear-gradient(90deg,${accent},transparent)`,
                    borderRadius: "16px 16px 0 0",
                  }}
                />
                {/* ghost number */}
                <p
                  aria-hidden
                  style={{
                    fontFamily: T.fontDisplay,
                    fontSize: "4.5rem",
                    fontWeight: 800,
                    color: `${accent}12`,
                    lineHeight: 1,
                    marginBottom: 12,
                    userSelect: "none",
                  }}
                >
                  {n}
                </p>
                <h3
                  style={{
                    fontFamily: T.fontDisplay,
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    color: T.textPrimary,
                    marginBottom: 10,
                  }}
                >
                  {title}
                </h3>
                <p style={{ color: T.textSub, fontSize: "0.875rem", lineHeight: 1.7 }}>{desc}</p>

                {/* step badge */}
                <div
                  style={{
                    position: "absolute",
                    top: 20,
                    right: 20,
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: `${accent}18`,
                    border: `1px solid ${accent}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: 700,
                    color: accent,
                    fontFamily: T.fontDisplay,
                  }}
                >
                  {i + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ LIVE EVENT PREVIEW ══════════ */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: 48 }}
          >
            {/* live pill */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                padding: "5px 14px",
                borderRadius: 9999,
                fontSize: 12,
                fontWeight: 600,
                background: "rgba(16,185,129,0.12)",
                border: "1px solid rgba(16,185,129,0.25)",
                color: "#34D399",
                marginBottom: 18,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#34D399",
                  animation: "pulse 2s infinite",
                  display: "inline-block",
                }}
              />
              Live from Firestore
            </span>
            <h2
              style={{
                fontFamily: T.fontDisplay,
                fontSize: "clamp(1.9rem,4vw,2.75rem)",
                fontWeight: 800,
                color: T.textPrimary,
                marginBottom: 12,
              }}
            >
              Events Happening Now
            </h2>
            <p style={{ color: T.textSub, fontSize: "1rem" }}>
              Real-time data — updates without any refresh
            </p>
          </motion.div>

          <EventFeed showFilters={false} showRsvp={false} />

          {!user && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ textAlign: "center", marginTop: 40 }}
            >
              <p style={{ color: T.textMuted, marginBottom: 16, fontSize: "0.9rem" }}>
                Sign up to RSVP for any of these events
              </p>
              <Link href="/signup">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  style={{
                    background: grad,
                    color: "#fff",
                    border: "none",
                    borderRadius: T.radiusSm,
                    padding: "12px 26px",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    fontFamily: T.fontBody,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  Sign up to RSVP <ArrowRight size={16} />
                </motion.button>
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      {/* ══════════ TESTIMONIALS ══════════ */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: 48 }}
          >
            <SectionLabel>Testimonials</SectionLabel>
            <h2
              style={{
                fontFamily: T.fontDisplay,
                fontSize: "clamp(1.9rem,4vw,2.75rem)",
                fontWeight: 800,
                color: T.textPrimary,
              }}
            >
              Loved by students & colleges
            </h2>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: 20,
            }}
          >
            {TESTIMONIALS.map(({ name, role, quote, initials, hue }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={glassCard({ padding: "28px 24px" })}
              >
                {/* Stars */}
                <div style={{ display: "flex", gap: 3, marginBottom: 16 }}>
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      size={14}
                      style={{ color: "#FBBF24", fill: "#FBBF24" }}
                      aria-hidden
                    />
                  ))}
                </div>
                <p
                  style={{
                    color: T.textSub,
                    fontSize: "0.9rem",
                    lineHeight: 1.7,
                    marginBottom: 20,
                    fontStyle: "italic",
                  }}
                >
                  &ldquo;{quote}&rdquo;
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: `hsl(${hue},65%,35%)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 13,
                      fontWeight: 700,
                      color: "#fff",
                      flexShrink: 0,
                    }}
                  >
                    {initials}
                  </div>
                  <div>
                    <p
                      style={{
                        color: T.textPrimary,
                        fontWeight: 600,
                        fontSize: "0.875rem",
                      }}
                    >
                      {name}
                    </p>
                    <p style={{ color: T.textMuted, fontSize: "0.775rem" }}>{role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ ROLE COMPARISON ══════════ */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: 48 }}
          >
            <SectionLabel>Who is it for?</SectionLabel>
            <h2
              style={{
                fontFamily: T.fontDisplay,
                fontSize: "clamp(1.9rem,4vw,2.75rem)",
                fontWeight: 800,
                color: T.textPrimary,
              }}
            >
              Two roles, one platform
            </h2>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
              gap: 20,
            }}
          >
            {[
              {
                label: "Student",
                accent: "#3B82F6",
                points: [
                  "Browse real-time event feed",
                  "Filter by hackathon / workshop / fest",
                  "One-click RSVP",
                  "Get notified when new events drop",
                  "Track registered events",
                ],
              },
              {
                label: "College Admin",
                accent: "#7C3AED",
                points: [
                  "Create events in seconds",
                  "Events go live instantly to all students",
                  "See full attendee list in real-time",
                  "Track registration analytics",
                  "Notify all students automatically",
                ],
              },
            ].map(({ label, accent, points }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={glassCard({
                  padding: "32px 28px",
                  border: `1px solid ${accent}30`,
                  position: "relative",
                  overflow: "hidden",
                })}
              >
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: `linear-gradient(90deg,${accent},transparent)`,
                  }}
                />
                <span
                  style={{
                    display: "inline-block",
                    padding: "4px 12px",
                    borderRadius: 8,
                    fontSize: 12,
                    fontWeight: 700,
                    background: `${accent}18`,
                    color: accent,
                    border: `1px solid ${accent}30`,
                    marginBottom: 20,
                    fontFamily: T.fontBody,
                    letterSpacing: "0.04em",
                  }}
                >
                  {label}
                </span>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                  {points.map((p) => (
                    <li
                      key={p}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 10,
                        color: T.textSub,
                        fontSize: "0.875rem",
                        lineHeight: 1.6,
                      }}
                    >
                      <Check
                        size={15}
                        style={{ color: accent, marginTop: 2, flexShrink: 0 }}
                        aria-hidden
                      />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link href="/signup" style={{ display: "block", marginTop: 28 }}>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      width: "100%",
                      background: `linear-gradient(135deg,${accent},${accent}bb)`,
                      color: "#fff",
                      border: "none",
                      borderRadius: T.radiusSm,
                      padding: "12px 0",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      fontFamily: T.fontBody,
                      cursor: "pointer",
                    }}
                  >
                    Join as {label}
                  </motion.button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA BANNER ══════════ */}
      <section style={{ padding: "80px 24px 100px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            style={{
              position: "relative",
              overflow: "hidden",
              borderRadius: 24,
              padding: "64px 48px",
              textAlign: "center",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid transparent",
              backgroundClip: "padding-box",
              boxShadow: "0 0 0 1px rgba(124,58,237,0.4), 0 0 80px rgba(124,58,237,0.12)",
            }}
          >
            {/* inner glow */}
            <GlowOrb
              style={{
                width: 400,
                height: 300,
                top: "50%",
                left: "50%",
                transform: "translate(-50%,-50%)",
                background: "radial-gradient(ellipse,rgba(124,58,237,0.1),transparent 70%)",
                filter: "blur(32px)",
              }}
            />

            <div style={{ position: "relative", zIndex: 1 }}>
              <h2
                style={{
                  fontFamily: T.fontDisplay,
                  fontSize: "clamp(2rem,5vw,3rem)",
                  fontWeight: 800,
                  color: T.textPrimary,
                  marginBottom: 16,
                }}
              >
                Ready to dive in?
              </h2>
              <p
                style={{
                  color: T.textSub,
                  fontSize: "1.05rem",
                  marginBottom: 36,
                  maxWidth: 480,
                  margin: "0 auto 36px",
                  lineHeight: 1.7,
                }}
              >
                Join thousands of students discovering real-time events on
                QueueSense. It&apos;s free.
              </p>
              <div
                style={{
                  display: "flex",
                  gap: 14,
                  justifyContent: "center",
                  flexWrap: "wrap",
                }}
              >
                <Link href="/signup">
                  <motion.button
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    style={{
                      background: grad,
                      color: "#fff",
                      border: "none",
                      borderRadius: T.radiusSm,
                      padding: "14px 32px",
                      fontSize: "1rem",
                      fontWeight: 600,
                      fontFamily: T.fontBody,
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      boxShadow: "0 0 40px rgba(124,58,237,0.4)",
                    }}
                  >
                    Create Free Account <ArrowRight size={18} />
                  </motion.button>
                </Link>
                <Link href="/login">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      background: "transparent",
                      color: T.textPrimary,
                      border: T.border,
                      borderRadius: T.radiusSm,
                      padding: "14px 32px",
                      fontSize: "1rem",
                      fontWeight: 600,
                      fontFamily: T.fontBody,
                      cursor: "pointer",
                    }}
                  >
                    Login
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer
        style={{
          padding: "28px 24px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            marginBottom: 10,
          }}
        >
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: 8,
              background: grad,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Zap size={13} style={{ color: "#fff" }} aria-hidden />
          </div>
          <span
            style={{
              fontFamily: T.fontDisplay,
              fontSize: "0.95rem",
              fontWeight: 700,
              color: T.textPrimary,
            }}
          >
            QueueSense
          </span>
        </div>
        <p style={{ color: T.textMuted, fontSize: "0.8rem" }}>
          © 2025 QueueSense. Built with Next.js &amp; Firebase.
        </p>
      </footer>
      <FirebaseTest />
      
    </div>
  );
}