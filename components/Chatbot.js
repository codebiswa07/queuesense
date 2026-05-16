"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot } from "lucide-react";

// const RESPONSES = [
//   { pattern: /register|rsvp|sign up|join/i, reply: "To register for an event, go to the Student Dashboard and click the **RSVP Now** button on any event card. You'll be instantly registered! 🎉" },
//   { pattern: /event|find|discover/i, reply: "Head to your **Student Dashboard** to see all live events. You can filter by Hackathon, Workshop, or Fest categories! 🔍" },
//   { pattern: /college|create|add|post/i, reply: "College admins can create events from the **College Dashboard**. Fill in the event details and it goes live instantly! 🏫" },
//   { pattern: /login|signup|account/i, reply: "Click **Login** or **Get Started** in the top navbar. During signup, choose your role — Student or College Admin. 🔐" },
//   { pattern: /notification|alert/i, reply: "You'll get instant notifications whenever a new event is posted by a college near you! 🔔" },
//   { pattern: /attendee|people|count/i, reply: "The attendee count updates in **real-time** on every event card. Watch it grow as students RSVP! 📈" },
//   { pattern: /help|hi|hello|hey/i, reply: "Hey there! 👋 I'm QueueBot. Ask me anything about events, RSVP, dashboards, or how QueueSense works!" },
//   { pattern: /bye|goodbye|thanks/i, reply: "Happy to help! 😊 Enjoy discovering events on QueueSense!" },
// ];

// const DEFAULT_REPLY = "I'm not sure about that. Try asking: 'How to RSVP?', 'Where are events?', or 'How to create an event?' 🤖";

// function getReply(input) {
//   for (const { pattern, reply } of RESPONSES) {
//     if (pattern.test(input)) return reply;
//   }
//   return DEFAULT_REPLY;
// }

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm QueueBot 🤖 Ask me anything about QueueSense — events, RSVP, dashboards!" }
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    if (!input.trim()) return;
    
    const userInput = input;
    
    const userMsg = {
      from: "user",
      text: userInput,
    };
  
    setMessages((prev) => [...prev, userMsg]);
  
    setInput("");
  
    try {
      const res = await fetch("/api/chatbot", {
        method: "POST",
      
        headers: {
          "Content-Type": "application/json",
        },
      
        body: JSON.stringify({
          message: userInput,
        }),
      });
    
      const data = await res.json();
    
      const botMsg = {
        from: "bot",
        text: data.reply,
      };
    
      setMessages((prev) => [...prev, botMsg]);
    
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: "AI server error.",
        },
      ]);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="glass-card overflow-hidden flex flex-col"
            style={{ width: 340, height: 480, boxShadow: "0 25px 80px rgba(0,0,0,0.6)" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4"
              style={{ background: "linear-gradient(135deg,#7C3AED22,#3B82F622)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg,#7C3AED,#3B82F6)" }}>
                  <Bot size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">QueueBot</p>
                  <p className="text-green-400 text-xs">● Online</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className="px-4 py-2.5 rounded-2xl text-sm max-w-[80%] leading-relaxed"
                    style={{
                      background: m.from === "user"
                        ? "linear-gradient(135deg,#7C3AED,#3B82F6)"
                        : "rgba(255,255,255,0.07)",
                      color: m.from === "user" ? "white" : "#CBD5E1",
                      borderBottomRightRadius: m.from === "user" ? "4px" : undefined,
                      borderBottomLeftRadius:  m.from === "bot"  ? "4px" : undefined,
                    }}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Input */}
            <div className="p-4 flex gap-2" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask anything…"
                style={{ flex: 1, fontSize: "0.85rem", padding: "0.6rem 0.9rem" }}
              />
              <button onClick={send}
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg,#7C3AED,#3B82F6)" }}>
                <Send size={16} className="text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-2xl flex items-center justify-center text-white"
        style={{
          background: "linear-gradient(135deg,#7C3AED,#3B82F6)",
          boxShadow: "0 8px 32px rgba(124,58,237,0.4)",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div key={open ? "x" : "chat"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
            {open ? <X size={22} /> : <MessageCircle size={22} />}
          </motion.div>
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
