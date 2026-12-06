import { useState } from "react";
import {
  UserRound,
  Mail,
  GraduationCap,
  LockKeyhole,
  Eye,
  EyeOff,
  ChevronDown,
} from "lucide-react";

import logo from "../assets/Logo_utama_MaxSkills-removebg-preview 1.png";
import logoHorizontal from "../assets/Logo MaxSkills horizontal.png";

function RegisterScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="w-full min-h-screen bg-linear-41 from-white to-gray-300 overflow-hidden">
      <img
        src={logo}
        alt="MaxSkills Logo"
        className="mx-auto mt-5 w-32 h-auto"
      />

      <div className="w-full max-w-xl mx-auto mt-5 rounded-xl bg-linear-to-r from-[#A99A71] via-[#EEE4B3] to-[#B7A77C] p-0.5">
        <div className="rounded-[10px] bg-white px-10 pt-5 pb-8 shadow-md min-h-[530px]">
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

            <form className="mt-4 space-y-3">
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
                  required
                  className="w-full h-9 rounded-lg border border-gray-300 pl-9 pr-3 text-sm outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3]"
                />
              </div>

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
                  required
                  className="w-full h-9 rounded-lg border border-gray-300 pl-9 pr-3 text-sm outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3]"
                />
              </div>

              <div className="relative">
                <GraduationCap
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                />

                <select
                  id="education"
                  name="education"
                  defaultValue=""
                  required
                  className="w-full h-9 appearance-none rounded-lg border border-gray-300 pl-9 pr-12 text-sm outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3] bg-white cursor-pointer"
                >
                  <option value="" disabled>
                    Pendidikan (SMA, SMK, Umum)
                  </option>
                  <option value="SMA">SMA</option>
                  <option value="SMK">SMK</option>
                  <option value="Umum">Umum</option>
                </select>

                {/* Garis Pemisah dan Icon Dropdown */}
                <span className="absolute right-8 top-1/2 -translate-y-1/2 h-6 w-px bg-gray-300 pointer-events-none" />

                <ChevronDown
                  size={17}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                />
              </div>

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
                  required
                  className="w-full h-9 rounded-lg border border-gray-300 pl-9 pr-12 text-sm outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3]"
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
                  required
                  className="w-full h-9 rounded-lg border border-gray-300 pl-9 pr-12 text-sm outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3]"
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

              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] py-2 text-base font-semibold text-white shadow-md transition-all duration-300"
              >
                Daftar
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
