import { useState } from "react";
import { supabase } from "../lib/supabase";

// ==========================================
// HOOK: useNavbar
//
// Mengelola logika navbar:
//   - State dropdown (buka/tutup)
//   - Proses logout via Supabase auth (dengan listener SIGNED_OUT)
// ==========================================

export function useNavbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const toggleDropdown = () => setIsDropdownOpen((prev) => !prev);
  const closeDropdown = () => setIsDropdownOpen(false);

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    let signedOut = false;

    // Mendengarkan perubahan status autentikasi untuk memastikan logout berhasil.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        signedOut = true;
      }
    });

    try {
      const { error } = await supabase.auth.signOut({ scope: "local" });

      if (error) {
        if (signedOut) {
          console.warn("Logout warning:", error);
        } else {
          throw error;
        }
      }
    } catch (error) {
      console.error("Logout error:", error);

      if (!signedOut) {
        alert("Terjadi kesalahan saat logout. Silakan coba lagi.");
      }
    } finally {
      subscription.unsubscribe();

      if (!signedOut) {
        setLoggingOut(false);
      }
    }
  };

  return {
    isDropdownOpen,
    loggingOut,
    toggleDropdown,
    closeDropdown,
    handleLogout,
  };
}
