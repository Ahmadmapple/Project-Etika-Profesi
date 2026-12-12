
import { MailCheck, ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import logo from "../assets/Logo_utama_MaxSkills-removebg-preview 1.png";
import logoHorizontal from "../assets/Logo MaxSkills horizontal.png";

function VerifyEmailScreen() {
  const location = useLocation();
  const email = location.state?.email;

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

            <div className="mt-10 flex justify-center">
              <div className="w-20 h-20 rounded-full bg-[#E8F1EC] flex items-center justify-center">
                <MailCheck
                  size={42}
                  strokeWidth={1.7}
                  className="text-[#214F3C]"
                />
              </div>
            </div>

            <h1 className="mt-6 text-center text-xl font-semibold text-gray-800">
              Periksa Email Kamu!
            </h1>

            <p className="mt-4 text-center text-sm leading-6 text-gray-600">
              Kami telah mengirimkan email verifikasi ke alamat email kamu.
              Silakan periksa kotak masuk dan klik tautan verifikasi
              untuk mengaktifkan akun MaxSkills.
            </p>

            {email && (
              <div className="mt-5 rounded-lg bg-gray-50 border border-gray-200 px-4 py-3">
                <p className="text-xs text-gray-500 text-center">
                  Email tujuan verifikasi
                </p>
                <p className="mt-1 text-sm font-semibold text-[#214F3C] text-center break-all">
                  {email}
                </p>
              </div>
            )}

            <p className="mt-5 text-xs text-gray-500 text-center leading-5">
              Tidak menemukan email? Periksa folder spam atau junk
              pada email kamu.
            </p>

            <Link
              to="/login"
              className="mt-8 w-full flex items-center justify-center gap-2 cursor-pointer rounded-xl bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] py-2.5 text-base font-semibold text-white shadow-md transition-all duration-300"
            >
              Kembali ke Login
              <ArrowRight size={18} />
            </Link>

            <hr className="w-full h-px border-t border-gray-300 mt-6" />

          </div>
        </div>
      </div>
    </div>
  );
}

export default VerifyEmailScreen;
