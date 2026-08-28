"use client";

import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import type { User as SupabaseUser } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

interface AuthContextType {
  user: SupabaseUser | null;
  profileName: string;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const supabase = useMemo(() => createClient(), []);

  // Initialize from cached session storage for instant 0ms flicker-free render
  const [profileName, setProfileName] = useState<string>(() => {
    if (typeof window !== "undefined") {
      try {
        return sessionStorage.getItem("serene_user_name") || "";
      } catch {
        // Ignore
      }
    }
    return "";
  });

  const [user, setUser] = useState<SupabaseUser | null>(() => {
    if (typeof window !== "undefined") {
      try {
        const cachedUser = sessionStorage.getItem("serene_auth_user");
        if (cachedUser) {
          return JSON.parse(cachedUser);
        }
      } catch {
        // Ignore
      }
    }
    return null;
  });

  const [loading, setLoading] = useState<boolean>(!user);

  useEffect(() => {
    let isMounted = true;

    const fetchUserAndProfile = async () => {
      try {
        const { data } = await supabase.auth.getUser();
        if (!isMounted) return;

        const currentUser = data.user || null;
        setUser(currentUser);

        if (currentUser) {
          try {
            sessionStorage.setItem("serene_auth_user", JSON.stringify(currentUser));
          } catch {
            // Ignore
          }

          const { data: dbProfile } = await supabase
            .from("profiles")
            .select("full_name")
            .eq("id", currentUser.id)
            .single();

          if (dbProfile?.full_name && isMounted) {
            setProfileName(dbProfile.full_name);
            try {
              sessionStorage.setItem("serene_user_name", dbProfile.full_name);
            } catch {
              // Ignore
            }
          }
        } else {
          try {
            sessionStorage.removeItem("serene_auth_user");
            sessionStorage.removeItem("serene_user_name");
          } catch {
            // Ignore
          }
          setProfileName("");
        }
      } catch {
        if (isMounted) {
          setUser(null);
          setProfileName("");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchUserAndProfile();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!isMounted) return;
      const currentUser = session?.user || null;
      setUser(currentUser);

      if (currentUser) {
        try {
          sessionStorage.setItem("serene_auth_user", JSON.stringify(currentUser));
        } catch {
          // Ignore
        }

        const { data: dbProfile } = await supabase
          .from("profiles")
          .select("full_name")
          .eq("id", currentUser.id)
          .single();

        if (dbProfile?.full_name && isMounted) {
          setProfileName(dbProfile.full_name);
          try {
            sessionStorage.setItem("serene_user_name", dbProfile.full_name);
          } catch {
            // Ignore
          }
        }
      } else {
        try {
          sessionStorage.removeItem("serene_auth_user");
          sessionStorage.removeItem("serene_user_name");
        } catch {
          // Ignore
        }
        setProfileName("");
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfileName("");
    try {
      sessionStorage.removeItem("serene_auth_user");
      sessionStorage.removeItem("serene_user_name");
    } catch {
      // Ignore
    }
  };

  return (
    <AuthContext.Provider value={{ user, profileName, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
