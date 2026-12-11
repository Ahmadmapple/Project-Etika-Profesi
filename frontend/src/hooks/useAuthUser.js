import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export function useAuthUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!isMounted) return;
      setUser(session?.user ?? null);
      setLoading(false);
    });

    //ngambil data pengguna
    const getCurrentUser = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();
      if (!isMounted) return;

      setUser(error ? null : user);
      setLoading(false);
    };

    getCurrentUser();
    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const fullName =
    user?.user_metadata?.full_name?.trim() ||
    user?.email?.split("@")[0] ||
    "Pengguna";

  return {
    user,
    fullName,
    loading,
  };
}
