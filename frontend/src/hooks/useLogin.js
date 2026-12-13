import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "../lib/supabase";

// ==========================================
// HOOK: useLogin
//
// Mengelola form login:
//   - State field (email, password, showPassword)
//   - State loading dan pesan error
//   - handleLogin: panggil Supabase signInWithPassword,
//     klasifikasikan error, navigasi setelah berhasil
// ==========================================

export function useLogin() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      setLoading(true);

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) throw error;

      if (!data.user) throw new Error("Gagal mendapatkan informasi akun.");

      setPassword("");

      navigate(location.state?.from || "/", { replace: true });
    } catch (error) {
      console.error("Login error:", error);

      if (
        error.code === "email_not_confirmed" ||
        error.message?.toLowerCase().includes("email not confirmed")
      ) {
        setErrorMessage(
          "Email kamu belum diverifikasi. Silakan periksa email dan lakukan verifikasi terlebih dahulu.",
        );
      } else if (error.code === "invalid_credentials") {
        setErrorMessage("Email atau password yang kamu masukkan salah.");
      } else {
        setErrorMessage(error.message || "Terjadi kesalahan saat masuk.");
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    loading,
    errorMessage,
    handleLogin,
  };
}
