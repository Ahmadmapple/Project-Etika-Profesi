import { useState } from "react";
import { supabase } from "../lib/supabase";

// ==========================================
// HOOK: useForgotPassword
//
// Mengelola form lupa password:
//   - State email, loading, errorMessage, successMessage
//   - handleForgotPassword: panggil Supabase resetPasswordForEmail
// ==========================================

export function useForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    try {
      setLoading(true);

      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        { redirectTo: `https://project-etika-profesi.vercel.app/reset-password` },
      );

      if (error) throw error;

      setSuccessMessage(
        "Jika email tersebut terdaftar, kami akan mengirimkan link untuk mengatur ulang password. Silakan periksa kotak masuk email kamu.",
      );

      setEmail("");
    } catch (error) {
      console.error("Forgot password error:", error);
      setErrorMessage(
        error.message ||
          "Terjadi kesalahan saat mengirim link reset password.",
      );
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    setEmail,
    loading,
    errorMessage,
    successMessage,
    handleForgotPassword,
  };
}
