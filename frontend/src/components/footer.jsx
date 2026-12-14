import { Link } from "react-router-dom";

import logo from "../assets/Logo_utama_MaxSkills-removebg-preview 1.png";

function Footer() {
  return (
    <footer className="bg-white px-6 md:px-10 py-7">
      <div className="max-w-350 mx-auto flex flex-col sm:flex-row justify-between items-start gap-8">
        {/* Footer Logo */}
        <div className="max-w-65">
          <img
            src={logo}
            alt="MaxSkills Logo"
            className="w-19 h-auto object-contain"
          />

          <p className="mt-2 text-xs font-medium text-[#214F3C] leading-relaxed">
            Belajar keterampilan praktis, selangkah demi selangkah
          </p>
        </div>

        {/* Site Map */}
        <div className="flex flex-col gap-3 text-sm text-[#214F3C]">
          <h3 className="font-bold">Site Map</h3>

          <Link
            to="/"
            className="font-medium hover:text-[#C79D45] transition-colors"
          >
            Beranda
          </Link>

          <Link
            to="/katalog-skill"
            className="font-medium hover:text-[#C79D45] transition-colors"
          >
            Katalog Skill
          </Link>

          <Link
            to="/tentang"
            className="font-medium hover:text-[#C79D45] transition-colors"
          >
            Tentang
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
