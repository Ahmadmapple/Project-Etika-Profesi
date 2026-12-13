import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

// ==========================================
// HOOK: useResetPassword
//
// Mengelola form reset password:
//   - Mendeteksi sesi pemulihan dari Supabase (event PASSWORD_RECOVERY)
//   - State password baru, konfirmasi, show/hide
//   - handleResetPassword: validasi, updateUser, lalu signOut
// ==========================================

export function useResetPassword() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [recoveryReady, setRecoveryReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);

  // Mendeteksi sesi pemulihan password dari Supabase.
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" && session) {
        setRecoveryReady(true);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (newPassword.length < 8) {
      setErrorMessage("Password minimal harus 8 karakter.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage("Konfirmasi password tidak cocok.");
      return;
    }

    try {
      setLoading(true);

      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;

      // Akhiri sesi pemulihan setelah password berhasil diubah.
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) {
        console.error("Sign out error:", signOutError);
      }

      setNewPassword("");
      setConfirmPassword("");
      setSuccess(true);
    } catch (error) {
      console.error("Reset password error:", error);
      setErrorMessage(
        error.message ||
          "Terjadi kesalahan saat mengatur ulang password.",
      );
    } finally {
      setLoading(false);
    }
  };

  return {
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    recoveryReady,
    loading,
    errorMessage,
    success,
    handleResetPassword,
  };
}
