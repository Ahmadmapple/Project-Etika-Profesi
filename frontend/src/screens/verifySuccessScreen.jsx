import { MailCheck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import logo from "../assets/Logo_utama_MaxSkills-removebg-preview 1.png";
import logoHorizontal from "../assets/Logo MaxSkills horizontal.png";

function VerifySuccessScreen() {
  return (
    <div className="w-full min-h-screen bg-linear-41 from-white to-gray-300 overflow-hidden">
      <img
        src={logo}
        alt="MaxSkills Logo"
        className="mx-auto mt-5 w-32 h-auto"
      />

      <div className="max-w-xl mx-4 sm:mx-auto mt-5 rounded-xl bg-linear-to-r from-[#A99A71] via-[#EEE4B3] to-[#B7A77C] p-0.5">
        <div className="rounded-[10px] bg-white px-10 pt-8 pb-10 shadow-md min-h-132.5 flex flex-col justify-center">
          <div className="w-full max-w-md mx-auto">
            <img
              src={logoHorizontal}
              alt="MaxSkills Horizontal Logo"
              className="mx-auto w-32 h-auto"
            />

            {/* Success Icon */}
            <div className="mt-10 flex justify-center">
              <div className="w-20 h-20 rounded-full bg-[#E8F1EC] flex items-center justify-center">
                <MailCheck
                  size={42}
                  strokeWidth={1.7}
                  className="text-[#214F3C]"
                />
              </div>
            </div>

            {/* Heading */}
            <h1 className="mt-6 text-center text-xl font-semibold text-gray-800">
              Email Berhasil Diverifikasi!
            </h1>

            {/* Description */}
            <p className="mt-4 text-center text-sm text-gray-600 leading-6">
              Selamat! Alamat email kamu telah berhasil diverifikasi. Sekarang
              akun MaxSkills kamu sudah siap digunakan. Silakan masuk untuk
              memulai perjalanan belajarmu.
            </p>

            {/* Login Button */}
            <Link
              to="/login"
              className="mt-8 w-full flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] py-2.5 text-base font-semibold text-white shadow-md transition-all duration-300"
            >
              Masuk Sekarang
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VerifySuccessScreen;
