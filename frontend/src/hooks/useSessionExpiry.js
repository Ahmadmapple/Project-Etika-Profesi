import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const SESSION_DURATION = 30 * 24 * 60 * 60 * 1000; // 30 hari
const SESSION_KEY = "maxskills_login_time";

// ==========================================
// HOOK: useSessionExpiry
//
// Mengelola masa berlaku sesi pengguna (30 hari):
//   - Menyimpan waktu login ke localStorage
//   - Memeriksa kedaluwarsa setiap 30 menit via setInterval
//   - Memanggil Supabase signOut otomatis jika sesi habis
// ==========================================

export function useSessionExpiry(userId, authLoading) {
  const [sessionStatus, setSessionStatus] = useState(null);

  useEffect(() => {
    if (authLoading) return;

    let timeoutId;
    let intervalId;
    let cancelled = false;

    // Bersihkan waktu login ketika pengguna logout.
    if (!userId) {
      timeoutId = window.setTimeout(() => {
        localStorage.removeItem(SESSION_KEY);
        setSessionStatus(null);
      }, 0);

      return () => window.clearTimeout(timeoutId);
    }

    let loginTime = Number(localStorage.getItem(SESSION_KEY));

    if (!Number.isFinite(loginTime) || loginTime <= 0) {
      loginTime = Date.now();
      localStorage.setItem(SESSION_KEY, String(loginTime));
    }

    const checkSession = () => {
      if (cancelled) return;

      const expired = Date.now() - loginTime >= SESSION_DURATION;

      setSessionStatus((prev) => {
        if (
          prev?.userId === userId &&
          prev?.loginTime === loginTime &&
          prev?.expired === expired
        ) {
          return prev;
        }
        return { userId, loginTime, expired };
      });

      if (expired) {
        window.clearInterval(intervalId);

        supabase.auth
          .signOut({ scope: "local" })
          .then(({ error }) => {
            if (error) console.error("Gagal mengakhiri sesi:", error);
          })
          .catch((error) => {
            console.error("Terjadi kesalahan saat logout:", error);
          });
      }
    };

    timeoutId = window.setTimeout(checkSession, 0);
    intervalId = window.setInterval(checkSession, 30 * 60 * 1000);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, [userId, authLoading]);

  const currentLoginTime = Number(localStorage.getItem(SESSION_KEY));

  const isSessionChecked =
    sessionStatus?.userId === userId &&
    sessionStatus?.loginTime === currentLoginTime;

  const isExpired = isSessionChecked ? sessionStatus.expired : false;

  return { isSessionChecked, isExpired };
}
