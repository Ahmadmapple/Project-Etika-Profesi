import { useState } from "react";
import { Mail, LockKeyhole, Eye, EyeOff, ArrowLeft } from "lucide-react";

import { Link, useNavigate, useLocation } from "react-router-dom";
import { supabase } from "../lib/supabase";

import logo from "../assets/Logo_utama_MaxSkills-removebg-preview 1.png";
import logoHorizontal from "../assets/Logo MaxSkills horizontal.png";

function LoginScreen() {
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setErrorMessage("");

    try {
      setLoading(true);

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password,
      });

      if (error) {
        throw error;
      }

      // Pastikan autentikasi berhasil
      if (!data.user) {
        throw new Error("Gagal mendapatkan informasi akun.");
      }

      // Bersihkan password
      setPassword("");

      // Kembali ke halaman yang sebelumnya ingin diakses
      navigate(location.state?.from || "/", {
        replace: true,
      });
    } catch (error) {
      console.error("Login error:", error);

      // Penanganan akun yang belum diverifikasi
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

      {/* Login Card */}
      <div className="max-w-xl mx-4 sm:mx-auto mt-5 rounded-xl bg-linear-to-r from-[#A99A71] via-[#EEE4B3] to-[#B7A77C] p-0.5">
        <div className="rounded-[10px] bg-white px-10 py-8 shadow-md">
          <div className="w-full max-w-md mx-auto">
            {/* Logo Horizontal */}
            <img
              src={logoHorizontal}
              alt="MaxSkills Horizontal Logo"
              className="mx-auto w-40 h-auto"
            />

            {/* Heading */}
            <h1 className="mt-6 text-center text-2xl font-semibold text-gray-800">
              Selamat Datang
              <br />
              Masuk untuk Raih Masa Depan
            </h1>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="mt-8 space-y-5">
              {/* Email */}
              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full rounded-lg border border-gray-300 pl-11 pr-4 py-3 outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3] disabled:bg-gray-100"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full rounded-lg border border-gray-300 pl-11 pr-14 py-3 outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3] disabled:bg-gray-100"
                />

                {/* Toggle Password */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Sembunyikan password" : "Tampilkan password"
                  }
                  disabled={loading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-6 rounded-md bg-[#216A4C] text-white hover:bg-[#174D37] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <Link
                  to="/forgot-password"
                  className="inline-block text-sm font-semibold cursor-pointer text-[#214F3C] hover:underline"
                >
                  Lupa Password?
                </Link>
              </div>

              {/* Error Message */}
              {errorMessage && (
                <p
                  role="alert"
                  className="text-sm text-red-600 text-center leading-relaxed"
                >
                  {errorMessage}
                </p>
              )}

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full cursor-pointer rounded-xl bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] disabled:opacity-60 disabled:cursor-not-allowed py-3 text-lg font-semibold text-white shadow-md transition-all duration-300"
              >
                {loading ? "Memproses..." : "Masuk"}
              </button>

              {/* Register Link */}
              <p className="text-center">
                Belum punya akun?{" "}
                <Link
                  to="/register"
                  className="text-[#214F3C] font-semibold hover:underline"
                >
                  Daftar
                </Link>
              </p>

              <hr className="w-full h-px border-t border-gray-300 my-4" />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginScreen;
