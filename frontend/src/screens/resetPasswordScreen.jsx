
import { useState, useEffect } from "react";
import {
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

import logo from "../assets/Logo_utama_MaxSkills-removebg-preview 1.png";
import logoHorizontal from "../assets/Logo MaxSkills horizontal.png";

function ResetPasswordScreen() {

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [recoveryReady, setRecoveryReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);

  // Mendeteksi sesi pemulihan password dari Supabase
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" && session) {
        setRecoveryReady(true);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Memproses password baru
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

      if (error) {
        throw error;
      }

      // Akhiri sesi pemulihan setelah password berhasil diubah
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
        error.message || "Terjadi kesalahan saat mengatur ulang password."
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

      {/* Reset Password Card */}
      <div className="max-w-xl mx-4 sm:mx-auto mt-5 rounded-xl bg-linear-to-r from-[#A99A71] via-[#EEE4B3] to-[#B7A77C] p-0.5">

        <div className="rounded-[10px] bg-white px-10 py-8 shadow-md">

          <div className="w-full max-w-md mx-auto">

            {/* Logo Horizontal */}
            <img
              src={logoHorizontal}
              alt="MaxSkills Horizontal Logo"
              className="mx-auto w-40 h-auto"
            />

            {success ? (
              <>
                {/* Success Heading */}
                <h1 className="mt-8 text-center text-2xl font-semibold text-gray-800">
                  Password Berhasil Diubah!
                </h1>

                <p className="mt-4 text-center text-sm leading-relaxed text-gray-600">
                  Password akun MaxSkills kamu berhasil diperbarui.
                  Silakan masuk menggunakan password baru.
                </p>

                <Link
                  to="/login"
                  className="mt-8 w-full flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] py-3 text-base font-semibold text-white shadow-md transition-all duration-300"
                >
                  Masuk Sekarang
                  <ArrowRight size={18} />
                </Link>
              </>
            ) : !recoveryReady ? (
              <>
                {/* Invalid / Unverified Link */}
                <h1 className="mt-8 text-center text-2xl font-semibold text-gray-800">
                  Reset Password
                </h1>

                <p className="mt-4 text-center text-sm leading-relaxed text-gray-600">
                  Sesi pemulihan password belum tersedia atau link
                  sudah tidak berlaku. Silakan minta link reset password
                  yang baru.
                </p>

                <Link
                  to="/forgot-password"
                  className="mt-8 w-full flex items-center justify-center rounded-xl bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] py-3 text-base font-semibold text-white shadow-md transition-all duration-300"
                >
                  Minta Link Baru
                </Link>
              </>
            ) : (
              <>
                {/* Heading */}
                <h1 className="mt-6 text-center text-2xl font-semibold text-gray-800">
                  Buat Password Baru
                </h1>

                <p className="mt-3 text-center text-sm leading-relaxed text-gray-600">
                  Masukkan password baru untuk akun MaxSkills kamu.
                </p>

                {/* Reset Password Form */}
                <form
                  onSubmit={handleResetPassword}
                  className="mt-8 space-y-5"
                >

                  {/* New Password */}
                  <div className="relative">

                    <LockKeyhole
                      size={19}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      id="newPassword"
                      name="newPassword"
                      placeholder="Password Baru"
                      autoComplete="new-password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      disabled={loading}
                      className="w-full rounded-lg border border-gray-300 pl-11 pr-14 py-3 outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3] disabled:bg-gray-100"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={
                        showPassword
                          ? "Sembunyikan password"
                          : "Tampilkan password"
                      }
                      disabled={loading}
                      className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-6 rounded-md bg-[#216A4C] text-white hover:bg-[#174D37] transition-colors cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                    </button>

                  </div>

                  {/* Confirm Password */}
                  <div className="relative">

                    <LockKeyhole
                      size={19}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
                    />

                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      id="confirmPassword"
                      name="confirmPassword"
                      placeholder="Konfirmasi Password Baru"
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      disabled={loading}
                      className="w-full rounded-lg border border-gray-300 pl-11 pr-14 py-3 outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3] disabled:bg-gray-100"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      aria-label={
                        showConfirmPassword
                          ? "Sembunyikan konfirmasi password"
                          : "Tampilkan konfirmasi password"
                      }
                      disabled={loading}
                      className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-6 rounded-md bg-[#216A4C] text-white hover:bg-[#174D37] transition-colors cursor-pointer"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                    </button>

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

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full cursor-pointer rounded-xl bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] disabled:opacity-60 disabled:cursor-not-allowed py-3 text-lg font-semibold text-white shadow-md transition-all duration-300"
                  >
                    {loading ? "Memproses..." : "Simpan Password Baru"}
                  </button>

                </form>
              </>
            )}

            <hr className="w-full h-px border-t border-gray-300 my-6" />

            {!success && (
              <div className="flex justify-center">
                <Link
                  to="/login"
                  className="text-sm font-semibold text-[#214F3C] hover:underline"
                >
                  Kembali ke Login
                </Link>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default ResetPasswordScreen;
