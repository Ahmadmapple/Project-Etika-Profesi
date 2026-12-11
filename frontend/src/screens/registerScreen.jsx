import { useState } from "react";
import { UserRound, Mail, LockKeyhole, Eye, EyeOff } from "lucide-react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";
import logo from "../assets/Logo_utama_MaxSkills-removebg-preview 1.png";
import logoHorizontal from "../assets/Logo MaxSkills horizontal.png";

function RegisterScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    // Validasi nama
    if (!name.trim()) {
      setErrorMessage("Nama lengkap wajib diisi.");
      return;
    }

    // Validasi password
    if (password.length < 8) {
      setErrorMessage("Password minimal harus 8 karakter.");
      return;
    }

    // Validasi konfirmasi password
    if (password !== confirmPassword) {
      setErrorMessage("Konfirmasi password tidak cocok.");
      return;
    }

    try {
      setLoading(true);

      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password: password,
        options: {
          data: {
            full_name: name.trim(),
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
    <div className="w-full min-h-screen bg-linear-41 from-white to-gray-300 overflow-hidden">
      <img
        src={logo}
        alt="MaxSkills Logo"
        className="mx-auto mt-5 w-32 h-auto"
      />

      <div className="w-full max-w-xl mx-auto mt-5 rounded-xl bg-linear-to-r from-[#A99A71] via-[#EEE4B3] to-[#B7A77C] p-0.5">
        <div className="rounded-[10px] bg-white px-10 pt-5 pb-8 shadow-md min-h-132.5">
          <div className="w-full max-w-md mx-auto">
            <img
              src={logoHorizontal}
              alt="MaxSkills Horizontal Logo"
              className="mx-auto w-32 h-auto"
            />

            <h1 className="mt-4 text-center text-xl font-semibold text-gray-800 leading-6">
              Buat Akun Baru, Mulai Perjalananmu
              <br />
              Menuju Sukses.
            </h1>

            <form onSubmit={handleRegister} className="mt-12 space-y-3">
              {/* Nama Lengkap */}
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
                  onChange={(e) => setName(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full h-9 rounded-lg border border-gray-300 pl-9 pr-3 text-sm outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3] disabled:bg-gray-100"
                />
              </div>

              {/* Email */}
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
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full h-9 rounded-lg border border-gray-300 pl-9 pr-3 text-sm outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3] disabled:bg-gray-100"
                />
              </div>

              {/* Password */}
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
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full h-9 rounded-lg border border-gray-300 pl-9 pr-12 text-sm outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3] disabled:bg-gray-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Sembunyikan password" : "Tampilkan password"
                  }
                  className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-5 rounded-md bg-[#216A4C] text-white hover:bg-[#174D37] transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {/* Konfirmasi Password */}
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
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full h-9 rounded-lg border border-gray-300 pl-9 pr-12 text-sm outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3] disabled:bg-gray-100"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={
                    showConfirmPassword
                      ? "Sembunyikan konfirmasi password"
                      : "Tampilkan konfirmasi password"
                  }
                  className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-5 rounded-md bg-[#216A4C] text-white hover:bg-[#174D37] transition-colors cursor-pointer"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={16} />
                  ) : (
                    <Eye size={16} />
                  )}
                </button>
              </div>

              {/* Pesan Error */}
              {errorMessage && (
                <p className="text-sm text-red-600 text-center">
                  {errorMessage}
                </p>
              )}

              {/* Pesan Sukses */}
              {successMessage && (
                <p className="text-sm text-green-700 text-center">
                  {successMessage}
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

              <p className="text-center text-sm">
                Sudah punya akun?{" "}
                <a
                  href="/login"
                  className="text-[#214F3C] font-semibold hover:underline"
                >
                  Masuk
                </a>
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
