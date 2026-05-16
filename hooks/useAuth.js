"use client";
import { useState, useEffect, createContext, useContext } from "react";
import { auth, db } from "@/lib/firebase";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendEmailVerification,
} from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        const docRef = doc(db, "users", firebaseUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserProfile(docSnap.data());
        }
      } else {
        setUser(null);
        setUserProfile(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    const cred = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
  
    // Reload latest user data
    await cred.user.reload();
  
    // Check verification
    if (!cred.user.emailVerified) {
    
      await signOut(auth);
    
      const error = new Error("Email not verified");
      error.code = "auth/email-not-verified";
    
      throw error;
    }
  
    // Load Firestore profile
    const docRef = doc(db, "users", cred.user.uid);
    const docSnap = await getDoc(docRef);
  
    if (docSnap.exists()) {
      setUserProfile(docSnap.data());
    }
  
    return cred;
  };

  const signup = async (email, password, name, role) => {
    try {
      // FIRST create account
      const cred = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // THEN send verification email
      await sendEmailVerification(cred.user, { url: "http://localhost:3000/verify", handleCodeInApp: false,});

      // User profile
      const profile = {
        name,
        email,
        role,
        createdAt: serverTimestamp(),
      };

      // Save to Firestore
      await setDoc(doc(db, "users", cred.user.uid), profile);

      setUserProfile(profile);

      return cred;

    } catch (error) {
      console.error("Signup Error:", error);
      throw error;
    }
  };

  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider value={{ user, userProfile, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
