"use client";

import { useEffect } from "react";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { reload } from "firebase/auth";

export default function VerifyPage() {
  const router = useRouter();

  useEffect(() => {
    async function checkVerification() {
      const user = auth.currentUser;

      if (!user) return;

      await reload(user);

      if (user.emailVerified) {
        if (user.emailVerified) {
          const role = localStorage.getItem("role");
                
          router.push(role === "college" ? "/college" : "/student");
        }
      }
    }

    checkVerification();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center text-white">
      Checking email verification...
    </div>
  );
}