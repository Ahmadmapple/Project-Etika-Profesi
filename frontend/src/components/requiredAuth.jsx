import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useAuthUser } from "../hooks/useAuthUser";
import { supabase } from "../lib/supabase";

const SESSION_DURATION = 30 * 24 * 60 * 60 * 1000;
const SESSION_KEY = "maxskills_login_time";

function RequireAuth() {
  const { user, loading } = useAuthUser();
  const location = useLocation();

  const [sessionStatus, setSessionStatus] = useState(null);

  const userId = user?.id;

  useEffect(() => {
    if (loading) return;

    let timeoutId;
    let intervalId;
    let cancelled = false;

    // Bersihkan waktu login ketika pengguna logout
    if (!userId) {
      timeoutId = window.setTimeout(() => {
        localStorage.removeItem(SESSION_KEY);
        setSessionStatus(null);
      }, 0);

      return () => window.clearTimeout(timeoutId);
    }

    // Ambil waktu login
    let loginTime = Number(localStorage.getItem(SESSION_KEY));

    // Jika belum ada, mulai hitung dari sekarang
    if (!Number.isFinite(loginTime) || loginTime <= 0) {
      loginTime = Date.now();
      localStorage.setItem(SESSION_KEY, String(loginTime));
    }

    // Periksa masa berlaku sesi
    const checkSession = () => {
      if (cancelled) return;

      const expired =
        Date.now() - loginTime >= SESSION_DURATION;

      setSessionStatus((prev) => {
        if (
          prev?.userId === userId &&
          prev?.loginTime === loginTime &&
          prev?.expired === expired
        ) {
          return prev;
        }

        return {
          userId,
          loginTime,
          expired,
        };
      });

      // Jika sudah melewati 30 hari, logout
      if (expired) {
        window.clearInterval(intervalId);

        supabase.auth
          .signOut({ scope: "local" })
          .then(({ error }) => {
            if (error) {
              console.error("Gagal mengakhiri sesi:", error);
            }
          })
          .catch((error) => {
            console.error("Terjadi kesalahan saat logout:", error);
          });
      }
    };

    // Pemeriksaan pertama dijalankan secara asynchronous
    timeoutId = window.setTimeout(checkSession, 0);

    // Pemeriksaan berikutnya setiap 30 menit
    intervalId = window.setInterval(checkSession, 30 * 60 * 1000);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, [userId, loading]);

  // Tunggu pemeriksaan autentikasi
  if (loading) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-gray-300 flex items-center justify-center font-sans">
        <p className="text-sm text-[#6C7470]">
          Memeriksa sesi pengguna...
        </p>
      </div>
    );
  }

  // Jika belum login, arahkan ke halaman login
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Pastikan sesi pengguna sudah diperiksa
  const currentLoginTime = Number(
    localStorage.getItem(SESSION_KEY),
  );

  const isSessionChecked =
    sessionStatus?.userId === userId &&
    sessionStatus?.loginTime === currentLoginTime;

  if (!isSessionChecked) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-gray-300 flex items-center justify-center font-sans">
        <p className="text-sm text-[#6C7470]">
          Memeriksa sesi pengguna...
        </p>
      </div>
    );
  }

  // Jika masa login habis
  if (sessionStatus.expired) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
}

export default RequireAuth;