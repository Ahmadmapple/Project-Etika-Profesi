
import { useState } from "react";
import { Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

import logo from "../assets/Logo_utama_MaxSkills-removebg-preview 1.png";
import logoHorizontal from "../assets/Logo MaxSkills horizontal.png";

function ForgotPasswordScreen() {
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
        {
          redirectTo: `${window.location.origin}/reset-password`,
        }
      );

      if (error) {
        throw error;
      }

      setSuccessMessage(
        "Jika email tersebut terdaftar, kami akan mengirimkan link untuk mengatur ulang password. Silakan periksa kotak masuk email kamu."
      );

      setEmail("");

    } catch (error) {
      console.error("Forgot password error:", error);

      setErrorMessage(
        error.message || "Terjadi kesalahan saat mengirim link reset password."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-linear-41 from-white to-gray-300 overflow-hidden font-sans">

      {/* Logo Utama */}
      <img
        src={logo}
        alt="MaxSkills Logo"
        className="mx-auto mt-5 w-32 h-auto"
      />

      {/* Forgot Password Card */}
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
              Lupa Password?
            </h1>

            {/* Description */}
            <p className="mt-3 text-center text-sm leading-relaxed text-gray-600">
              Jangan khawatir! Masukkan alamat email yang terdaftar
              pada akun Anda. Kami akan mengirimkan link untuk
              mengatur ulang password Anda.
            </p>

            {/* Forgot Password Form */}
            <form
              onSubmit={handleForgotPassword}
              className="mt-8 space-y-5"
            >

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
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full rounded-lg border border-gray-300 pl-11 pr-4 py-3 outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3] disabled:bg-gray-100"
                />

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

              {/* Success Message */}
              {successMessage && (
                <p
                  role="status"
                  className="text-sm text-green-700 text-center leading-relaxed"
                >
                  {successMessage}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full cursor-pointer rounded-xl bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] disabled:opacity-60 disabled:cursor-not-allowed py-3 text-lg font-semibold text-white shadow-md transition-all duration-300"
              >
                {loading ? "Mengirim..." : "Kirim Link Reset Password"}
              </button>

              {/* Back to Login */}
              <div className="flex justify-center">

                <Link
                  to="/login"
                  className="flex items-center gap-2 text-sm font-semibold text-[#214F3C] hover:underline"
                >
                  Kembali ke Login
                </Link>

              </div>

              <hr className="w-full h-px border-t border-gray-300 my-4" />

            </form>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPasswordScreen;
