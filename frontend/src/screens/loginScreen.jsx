import { useState } from "react";
import { Mail, LockKeyhole, Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/Logo_utama_MaxSkills-removebg-preview 1.png";
import logoHorizontal from "../assets/Logo MaxSkills horizontal.png";

function LoginScreen() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full min-h-screen bg-linear-41 from-white to-gray-300 overflow-hidden">
      <img
        src={logo}
        alt="MaxSkills Logo"
        className="mx-auto mt-5 w-32 h-auto"
      />

      <div className="w-full max-w-xl mx-auto mt-5 rounded-xl bg-linear-to-r from-[#A99A71] via-[#EEE4B3] to-[#B7A77C] p-0.5">
        <div className="rounded-[10px] bg-white px-10 py-8 shadow-md">
          <div className="w-full max-w-md mx-auto">
            <img
              src={logoHorizontal}
              alt="MaxSkills Horizontal Logo"
              className="mx-auto w-40 h-auto"
            />

            <h1 className="mt-6 text-center text-2xl font-semibold text-gray-800">
              Selamat Datang <br />
              Masuk untuk Raih Masa Depan.
            </h1>

            <form className="mt-8 space-y-5">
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
                  required
                  className="w-full rounded-lg border border-gray-300 pl-11 pr-4 py-3 outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3]"
                />
              </div>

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
                  required
                  className="w-full rounded-lg border border-gray-300 pl-11 pr-14 py-3 outline-none focus:border-[#A99A71] focus:ring-2 focus:ring-[#EEE4B3]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Sembunyikan password" : "Tampilkan password"
                  }
                  className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-6 rounded-md bg-[#216A4C] text-white hover:bg-[#174D37] transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              <div className="text-right">
                <Link
                  to="/forgot-password"
                  className="inline-block text-sm font-semibold cursor-pointer text-[#214F3C] hover:underline"
                >
                  Lupa Password?
                </Link>
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] py-3 text-lg font-semibold text-white shadow-md transition-all duration-300"
              >
                Masuk
              </button>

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
