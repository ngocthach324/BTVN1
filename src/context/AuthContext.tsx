"use client";

import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import type { User as SupabaseUser } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

interface AuthContextType {
  user: SupabaseUser | null;
  profileName: string;
  role: string;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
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

  const [role, setRole] = useState<string>(() => {
    if (typeof window !== "undefined") {
      try {
        return sessionStorage.getItem("serene_user_role") || "";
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
            .select("full_name, role")
            .eq("id", currentUser.id)
            .single();

          if (isMounted) {
            if (dbProfile?.full_name) {
              setProfileName(dbProfile.full_name);
              try {
                sessionStorage.setItem("serene_user_name", dbProfile.full_name);
              } catch {
                // Ignore
              }
            }
            const userRole = dbProfile?.role || "patient";
            setRole(userRole);
            try {
              sessionStorage.setItem("serene_user_role", userRole);
            } catch {
              // Ignore
            }
          }
        } else {
          try {
            sessionStorage.removeItem("serene_auth_user");
            sessionStorage.removeItem("serene_user_name");
            sessionStorage.removeItem("serene_user_role");
          } catch {
            // Ignore
          }
          setProfileName("");
          setRole("");
        }
      } catch {
        if (isMounted) {
          setUser(null);
          setProfileName("");
          setRole("");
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
          .select("full_name, role")
          .eq("id", currentUser.id)
          .single();

        if (isMounted) {
          if (dbProfile?.full_name) {
            setProfileName(dbProfile.full_name);
            try {
              sessionStorage.setItem("serene_user_name", dbProfile.full_name);
            } catch {
              // Ignore
            }
          }
          const userRole = dbProfile?.role || "patient";
          setRole(userRole);
          try {
            sessionStorage.setItem("serene_user_role", userRole);
          } catch {
            // Ignore
          }
        }
      } else {
        try {
          sessionStorage.removeItem("serene_auth_user");
          sessionStorage.removeItem("serene_user_name");
          sessionStorage.removeItem("serene_user_role");
        } catch {
          // Ignore
        }
        setProfileName("");
        setRole("");
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  const signOut = async () => {
    try {
      await supabase.auth.signOut();
    } catch {
      // Ignore
    }
    setUser(null);
    setProfileName("");
    setRole("");
    if (typeof window !== "undefined") {
      try {
        sessionStorage.removeItem("serene_auth_user");
        sessionStorage.removeItem("serene_user_name");
        sessionStorage.removeItem("serene_user_role");
        localStorage.removeItem("serene_auth_user");
        localStorage.removeItem("serene_user_name");
        localStorage.removeItem("serene_user_role");
      } catch {
        // Ignore
      }
      router.push("/login");
      router.refresh();
    }
  };

  return (
    <AuthContext.Provider value={{ user, profileName, role, loading, signOut }}>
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
