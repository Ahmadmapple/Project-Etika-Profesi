import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

// ==========================================
// HOOK: useRegister
//
// Mengelola form registrasi:
//   - State tiap field (name, email, password, confirmPassword)
//   - State show/hide password
//   - Per-field error state dan global error
//   - handleRegister: validasi semua field, lalu panggil Supabase signUp
// ==========================================

export function useRegister() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const clearFieldErrors = () => {
    setNameError("");
    setEmailError("");
    setPasswordError("");
    setConfirmPasswordError("");
    setErrorMessage("");
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    clearFieldErrors();

    const trimmedName = name.trim();

    // Validasi nama
    if (!trimmedName) { setNameError("Nama wajib diisi."); return; }
    if (trimmedName.length < 2) { setNameError("Nama minimal 2 karakter."); return; }
    if (trimmedName.length > 70) { setNameError("Nama maksimal 70 karakter."); return; }

    // Validasi email
    if (!email.trim()) { setEmailError("Email wajib diisi."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError("Format email tidak valid.");
      return;
    }

    // Validasi password
    if (password.length < 8) { setPasswordError("Password minimal 8 karakter."); return; }

    // Validasi konfirmasi password
    if (!confirmPassword) { setConfirmPasswordError("Konfirmasi password wajib diisi."); return; }
    if (password !== confirmPassword) {
      setConfirmPasswordError("Konfirmasi password tidak cocok.");
      return;
    }

    try {
      setLoading(true);

      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { full_name: trimmedName },
          emailRedirectTo: `https://project-etika-profesi.vercel.app/verify-success`,
        },
      });

      if (error) throw error;

      setPassword("");
      setConfirmPassword("");

      navigate("/verify-email", { state: { email: email.trim() } });
    } catch (error) {
      console.error("Register error:", error);
      setErrorMessage(error.message || "Terjadi kesalahan saat membuat akun.");
    } finally {
      setLoading(false);
    }
  };

  return {
    name, setName,
    email, setEmail,
    password, setPassword,
    confirmPassword, setConfirmPassword,
    showPassword, setShowPassword,
    showConfirmPassword, setShowConfirmPassword,
    nameError, setNameError,
    emailError, setEmailError,
    passwordError, setPasswordError,
    confirmPasswordError, setConfirmPasswordError,
    loading,
    errorMessage, setErrorMessage,
    handleRegister,
  };
}
