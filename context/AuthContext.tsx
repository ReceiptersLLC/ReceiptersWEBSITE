"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User,
  GoogleAuthProvider,
  signInWithPopup,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import axios from "axios";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  /** False when the Firebase client config is missing, so sign-in cannot work. */
  authAvailable: boolean;
  /** remember: stay signed in after the browser closes (default true). */
  login: (email: string, password: string, remember?: boolean) => Promise<void>;
  signUp: (payload: Record<string, string>) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  /** Emails a password reset link. Firebase sends nothing if no account uses the address. */
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// lib/firebase exports a null `auth` when NEXT_PUBLIC_FIREBASE_API_KEY is not set.
// The rest of the site must keep working in that case.
const authAvailable = Boolean(auth);

const AUTH_UNAVAILABLE_MESSAGE =
  "Sign-in is temporarily unavailable on the website. Please use the Receipters app.";

function assertAuthAvailable() {
  if (!authAvailable) {
    throw new Error(AUTH_UNAVAILABLE_MESSAGE);
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authAvailable) {
      setLoading(false);
      return;
    }

    // Tracks whether someone was signed in, so a visitor who never signed in costs no server call.
    let wasSignedIn = false;
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      // The page can render straight away; the session cookie is synced in the background.
      setUser(currentUser);
      setLoading(false);
      if (currentUser) {
        wasSignedIn = true;
        currentUser
          .getIdToken()
          .then((idToken) => axios.post("/api/auth/login", { idToken }))
          .catch((err) => console.error("Failed to sync session cookie on login:", err));
      } else if (wasSignedIn) {
        wasSignedIn = false;
        axios.post("/api/auth/logout").catch((err) => console.error("Failed to clear session cookie on logout:", err));
      }
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string, remember = true) => {
    assertAuthAvailable();
    await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signUp = async (payload: Record<string, string>) => {
    assertAuthAvailable();
    try {
      // 1. Register user via our API route
      await axios.post("/api/auth/signup", payload);
    } catch (error: any) {
      const serverMessage = error.response?.data?.message || "An error occurred during registration.";
      throw new Error(serverMessage);
    }
    
    // 2. Sign in locally to trigger onAuthStateChanged
    await signInWithEmailAndPassword(auth, payload.email, payload.password);
  };

  const loginWithGoogle = async () => {
    assertAuthAvailable();
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    
    if (result.user) {
      try {
        // Sync user profile to Firestore database if they are a new user
        const userDocRef = doc(db, "users", result.user.uid);
        const userDoc = await getDoc(userDocRef);
        if (!userDoc.exists()) {
          const names = result.user.displayName?.split(" ") || [];
          await setDoc(userDocRef, {
            firstName: names[0] || "",
            middleName: "",
            lastName: names.slice(1).join(" ") || "",
            email: result.user.email || "",
            phoneNumber: result.user.phoneNumber || "",
            createdAt: new Date().toISOString(),
          });
        }
      } catch (firestoreError) {
        console.warn("Failed to sync user profile to Firestore (Firestore might not be initialized):", firestoreError);
      }
    }
  };

  const logout = async () => {
    if (!authAvailable) return;
    await firebaseSignOut(auth);
  };

  const resetPassword = async (email: string) => {
    assertAuthAvailable();
    await sendPasswordResetEmail(auth, email, { url: `${window.location.origin}/login` });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authAvailable,
        login,
        signUp,
        loginWithGoogle,
        logout,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
