import type { Session, User } from "@supabase/supabase-js";
import { useRouter } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";

type AuthState = { user: User | null; session: Session | null; loading: boolean; recovery: boolean };

const AuthContext = createContext<AuthState>({ user: null, session: null, loading: true, recovery: false });

/** Single app-wide auth listener: keeps session state and refreshes the signed-in user's data. */
export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [state, setState] = useState<AuthState>({ user: null, session: null, loading: true, recovery: false });

  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.slice(1));
    if (params.get("type") === "recovery") sessionStorage.setItem("drip-recovery", "true");
    let alive = true;
    let revision = 0;
    const validate = async (session: Session | null) => {
      const current = ++revision;
      const { data: { user } } = await supabase.auth.getUser();
      if (alive && current === revision) setState({ user, session: user ? session : null, loading: false, recovery: sessionStorage.getItem("drip-recovery") === "true" });
    };
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") {
        revision++;
        sessionStorage.removeItem("drip-recovery");
        setState({ user: null, session: null, loading: false, recovery: false });
        queryClient.removeQueries({ queryKey: ["me"] });
        void router.invalidate();
      } else if (event === "INITIAL_SESSION" || event === "SIGNED_IN" || event === "USER_UPDATED" || event === "PASSWORD_RECOVERY") {
        if (event === "PASSWORD_RECOVERY") sessionStorage.setItem("drip-recovery", "true");
        // Auth calls must not run synchronously inside the listener's auth lock.
        queueMicrotask(() => void validate(session));
        if (event === "SIGNED_IN" || event === "USER_UPDATED") {
          void queryClient.invalidateQueries({ queryKey: ["me"] });
          void router.invalidate();
        }
      }
    });
    return () => { alive = false; data.subscription.unsubscribe(); };
  }, [queryClient, router]);

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}
