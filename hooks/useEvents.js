"use client";
import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  updateDoc,
  arrayUnion,
  addDoc,
  serverTimestamp,
  getDoc,
} from "firebase/firestore";

export function useEvents(filterType = "all") {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "events"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      const filtered = filterType === "all" ? data : data.filter((e) => e.type === filterType);
      setEvents(filtered);
      setLoading(false);
    });
    return () => unsub();
  }, [filterType]);

  return { events, loading };
}

export async function rsvpEvent(eventId, uid) {
  const ref = doc(db, "events", eventId);
  await updateDoc(ref, { attendees: arrayUnion(uid) });
}

export async function createEvent(eventData) {
  const ref = await addDoc(collection(db, "events"), {
    ...eventData,
    attendees: [],
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function getEvent(id) {
  const snap = await getDoc(doc(db, "events", id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export function useEventLive(id) {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const unsub = onSnapshot(doc(db, "events", id), (snap) => {
      if (snap.exists()) setEvent({ id: snap.id, ...snap.data() });
      setLoading(false);
    });
    return () => unsub();
  }, [id]);

  return { event, loading };
}
