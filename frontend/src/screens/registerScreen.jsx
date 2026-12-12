import { useState } from "react";
import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowLeft,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

import logo from "../assets/Logo_utama_MaxSkills-removebg-preview 1.png";
import logoHorizontal from "../assets/Logo MaxSkills horizontal.png";

function RegisterScreen() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Proses registrasi
  const handleRegister = async (e) => {
    e.preventDefault();

    setErrorMessage("");
    setNameError("");
    setEmailError("");
    setPasswordError("");
    setConfirmPasswordError("");

    const trimmedName = name.trim();

    // Validasi nama
    if (!trimmedName) {
      setNameError("Nama wajib diisi.");
      return;
    }

    if (trimmedName.length < 2) {
      setNameError("Nama minimal 2 karakter.");
      return;
    }

    if (trimmedName.length > 70) {
      setNameError("Nama maksimal 70 karakter.");
      return;
    }

    // Validasi email
    if (!email.trim()) {
      setEmailError("Email wajib diisi.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError("Format email tidak valid.");
      return;
    }

    // Validasi password
    if (password.length < 8) {
      setPasswordError("Password minimal 8 karakter.");
      return;
    }

    // Validasi konfirmasi password
    if (!confirmPassword) {
      setConfirmPasswordError("Konfirmasi password wajib diisi.");
      return;
    }

    if (password !== confirmPassword) {
      setConfirmPasswordError("Konfirmasi password tidak cocok.");
      return;
    }

    try {
      setLoading(true);

      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password: password,
        options: {
          data: {
            full_name: trimmedName,
          },
          emailRedirectTo: `${window.location.origin}/verify-success`,
        },
      });

      if (error) {
        throw error;
      }

      // Bersihkan password setelah registrasi berhasil
      setPassword("");
      setConfirmPassword("");

      // Arahkan ke halaman verifikasi email
      navigate("/verify-email", {
        state: {
          email: email.trim(),
        },
      });
    } catch (error) {
      console.error("Register error:", error);

      setErrorMessage(error.message || "Terjadi kesalahan saat membuat akun.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-linear-41 from-white to-gray-300 overflow-hidden">
      {/* Kembali ke Beranda */}
      <div className="absolute top-5 left-5 sm:top-6 sm:left-8 z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#214F3C] hover:text-[#C79D45] transition-colors"
        >
          <ArrowLeft size={16} />
          Kembali ke Beranda
        </Link>
      </div>

      {/* Logo Utama */}
      <img
        src={logo}
        alt="MaxSkills Logo"
        className="mx-auto mt-14 sm:mt-5 w-32 h-auto"
      />

      {/* Register Card */}
      <div className="max-w-xl mx-4 sm:mx-auto mt-5 rounded-xl bg-linear-to-r from-[#A99A71] via-[#EEE4B3] to-[#B7A77C] p-0.5">
        <div className="rounded-[10px] bg-white px-10 pt-5 pb-8 shadow-md min-h-132.5">
          <div className="w-full max-w-md mx-auto">
            {/* Logo Horizontal */}
            <img
              src={logoHorizontal}
              alt="MaxSkills Horizontal Logo"
              className="mx-auto w-32 h-auto"
            />

            {/* Heading */}
            <h1 className="mt-4 text-center text-xl font-semibold text-gray-800 leading-6">
              Buat Akun Baru, Mulai Perjalananmu
              <br />
              Menuju Sukses
            </h1>

            {/* Register Form */}
            <form
              onSubmit={handleRegister}
              noValidate
              className="mt-12 space-y-3"
            >
              {/* Nama Lengkap */}
              <div className="space-y-1.5">
                <div className="relative">
                  <UserRound
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Nama Lengkap"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setNameError("");
                      setErrorMessage("");
                    }}
                    required
                    disabled={loading}
                    aria-invalid={!!nameError}
                    className={`w-full h-9 rounded-lg border pl-9 pr-3 text-sm outline-none transition disabled:bg-gray-100 ${
                      nameError
                        ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                        : "border-gray-300 focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3]"
                    }`}
                  />
                </div>

                {/* Help Text Nama */}
                {nameError ? (
                  <p className="ml-1 text-[10px] text-red-600">{nameError}</p>
                ) : (
                  <p className="ml-1 text-[10px] text-[#8A948E]">
                    Masukkan nama lengkap dengan 2–70 karakter.
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailError("");
                      setErrorMessage("");
                    }}
                    required
                    disabled={loading}
                    className={`w-full h-9 rounded-lg border pl-9 pr-3 text-sm outline-none transition disabled:bg-gray-100 ${
                      emailError
                        ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                        : "border-gray-300 focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3]"
                    }`}
                  />
                </div>

                {emailError && (
                  <p className="ml-1 text-[10px] text-red-600">{emailError}</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="relative">
                  <LockKeyhole
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="Password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setPasswordError("");
                      setErrorMessage("");
                    }}
                    required
                    disabled={loading}
                    aria-describedby="password-help"
                    className="w-full h-9 rounded-lg border border-gray-300 pl-9 pr-12 text-sm outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3] disabled:bg-gray-100"
                  />

                  {/* Toggle Password */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword
                        ? "Sembunyikan password"
                        : "Tampilkan password"
                    }
                    disabled={loading}
                    className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-5 rounded-md bg-[#216A4C] text-white hover:bg-[#174D37] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {/* Help Text Password */}
                {passwordError ? (
                  <p
                    id="password-help"
                    className="ml-1 text-[10px] text-red-600"
                  >
                    {passwordError}
                  </p>
                ) : (
                  <p
                    id="password-help"
                    className="ml-1 text-[10px] text-[#8A948E]"
                  >
                    Gunakan password minimal 8 karakter.
                  </p>
                )}
              </div>

              {/* Konfirmasi Password */}
              <div className="space-y-1.5">
                <div className="relative">
                  <LockKeyhole
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="Konfirmasi Password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setConfirmPasswordError("");
                      setErrorMessage("");
                    }}
                    required
                    disabled={loading}
                    className="w-full h-9 rounded-lg border border-gray-300 pl-9 pr-12 text-sm outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3] disabled:bg-gray-100"
                  />

                  {/* Toggle Confirm Password */}
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={
                      showConfirmPassword
                        ? "Sembunyikan konfirmasi password"
                        : "Tampilkan konfirmasi password"
                    }
                    disabled={loading}
                    className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-5 rounded-md bg-[#216A4C] text-white hover:bg-[#174D37] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}
                  </button>
                </div>

                {/* Error Konfirmasi Password */}
                {confirmPasswordError && (
                  <p className="ml-1 text-[10px] text-red-600">
                    {confirmPasswordError}
                  </p>
                )}
              </div>

              {/* Pesan Error */}
              {errorMessage && (
                <p role="alert" className="text-sm text-red-600 text-center">
                  {errorMessage}
                </p>
              )}

              {/* Tombol Daftar */}
              <button
                type="submit"
                disabled={loading}
                className="w-full cursor-pointer rounded-xl bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] disabled:opacity-60 disabled:cursor-not-allowed py-2 text-base font-semibold text-white shadow-md transition-all duration-300"
              >
                {loading ? "Memproses..." : "Daftar"}
              </button>

              {/* Link Login */}
              <p className="text-center text-sm">
                Sudah punya akun?{" "}
                <Link
                  to="/login"
                  className="text-[#214F3C] font-semibold hover:underline"
                >
                  Masuk
                </Link>
              </p>

              <hr className="w-full h-px border-t border-gray-300 mt-4" />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterScreen;
