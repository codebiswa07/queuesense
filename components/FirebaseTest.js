"use client";

import { useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function FirebaseTest() {
  useEffect(() => {
    async function testConnection() {
      try {
        const querySnapshot = await getDocs(collection(db, "1"));

        console.log("✅ Firebase Database Connected");
        console.log("Documents found:", querySnapshot.size);

        querySnapshot.forEach((doc) => {
          console.log(doc.id, "=>", doc.data());
        });

      } catch (error) {
        console.error("❌ Firebase Error:", error);
      }
    }

    testConnection();
  }, []);

  return <div>Firebase Testing...</div>;
}