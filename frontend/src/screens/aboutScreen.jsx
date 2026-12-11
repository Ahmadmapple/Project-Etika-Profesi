import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import NavBar from "../components/navbar";
import tentangBanner from "../assets/tentangBanner.jpg";
import logoHorizontal from "../assets/Logo MaxSkills horizontal.png";

const PILLARS = [
  {
    number: "01",
    title: "Belajar terarah",
    description:
      "Roadmap membuat langkah berikutnya selalu jelas dan mudah diikuti",
  },
  {
    number: "02",
    title: "Berani Praktik",
    description:
      "Kuis dan proyek membantu mengubah teori menjadi kemampuan",
  },
  {
    number: "03",
    title: "Siap Bertumbuh",
    description: "Bangun kepercayaan diri seiring waktu",
  },
];

const CREATORS = [
  {
    initials: "DP",
    name: "Dwaia Prananta Ginting",
  },
  {
    initials: "AC",
    name: "Achmad Caesar Ramadhan",
  },
  {
    initials: "ZA",
    name: "Zaskiah Angreani",
  },
];

function AboutScreen() {
  return (
    <div className="w-full min-h-screen bg-linear-41 from-white to-gray-300 font-sans text-[#1E2923] flex flex-col">
      <NavBar />

      <main className="flex-1 w-full mx-auto px-6 md:px-10 py-6 space-y-10 pb-12">
        {/* Hero Banner Tentang MaxSkills */}
        <section className="rounded-md overflow-hidden bg-[#214F3C] text-white grid grid-cols-1 lg:grid-cols-12 shadow-xs">
          <div className="lg:col-span-6 p-7 md:p-10 flex flex-col justify-center space-y-4">
            <span className="text-xs font-medium text-[#D8E6DF]">
              Tentang MaxSkills
            </span>
            <h1 className="text-2xl md:text-3xl font-bold leading-snug">
              Skill Praktis untuk masa depan yang kamu pilih sendiri
            </h1>
            <p className="text-xs md:text-sm text-white/90 leading-relaxed">
              MaxSkills adalah ruang belajar untuk siapa saja yang ingin
              mengembangkan keterampilan siap kerja. Melalui roadmap yang
              terarah, materi ringkas, kuis, dan proyek praktik, setiap langkah
              kecil membawamu lebih dekat ke tujuanmu
            </p>
          </div>

          <div className="lg:col-span-6 min-h-60 md:min-h-75 overflow-hidden bg-[#193C2E]">
            <img
              src={tentangBanner}
              alt="Tentang MaxSkills"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </section>

        {/* 3 Poin Keunggulan (01, 02, 03) */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {PILLARS.map((item) => (
            <div key={item.number} className="space-y-1.5">
              <p className="text-xs font-bold text-[#9AA39E]">{item.number}</p>
              <h2 className="text-base font-bold text-[#1E2923]">
                {item.title}
              </h2>
              <p className="text-xs md:text-sm text-[#6C7470] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </section>

        <hr className="border-gray-300/80" />

        {/* Temui Pembuat MaxSkills */}
        <section className="space-y-7 pt-1">
          <h2 className="text-center text-lg md:text-xl font-bold text-[#1E2923]">
            Temui Pembuat MaxSkills
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {CREATORS.map((creator) => (
              <div
                key={creator.initials}
                className="flex flex-col items-center text-center space-y-3"
              >
                <div className="w-24 h-24 rounded-full bg-[#DFC57B] border-4 border-[#214F3C] flex items-center justify-center shadow-2xs">
                  <span className="text-2xl font-bold text-[#214F3C]">
                    {creator.initials}
                  </span>
                </div>
                <p className="text-xs md:text-sm font-medium text-[#1E2923]">
                  {creator.name}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Banner Ajakan Mulai Belajar (Diperbesar agar proporsional dengan Figma) */}
        <section className="w-full rounded-md bg-linear-to-r from-[#2D6A4F] via-[#214F3C] to-[#1B4332] text-white px-7 py-9 md:px-10 md:py-11 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 shadow-xs">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-wider text-white/85 font-semibold">
              LANGKAH KECIL, HASIL NYATA
            </p>
            <h2 className="text-xl md:text-2xl font-bold leading-snug">
              Mulai Pelajari Keterampilanmu Hari Ini
            </h2>
          </div>

          <Link
            to="/katalog-skill"
            className="w-12 h-12 rounded-md bg-[#C8A951] hover:bg-[#B89840] text-white flex items-center justify-center shrink-0 transition"
            aria-label="Mulai Pelajari Keterampilanmu Hari Ini"
          >
            <ArrowRight size={22} />
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 px-6 md:px-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="space-y-2.5 max-w-xs">
            <img
              src={logoHorizontal}
              alt="MaxSkills Logo"
              className="w-32 h-auto"
            />
            <p className="text-xs text-[#6C7470] leading-relaxed">
              Belajar keterampilan praktis, selangkah demi selangkah menuju
              kesiapan kerja.
            </p>
          </div>

          <div className="space-y-2 text-xs text-[#6C7470]">
            <p className="font-semibold text-[#1E2923] uppercase tracking-wider text-[11px]">
              Menu
            </p>
            <ul className="space-y-1.5">
              <li>
                <Link to="/tentang" className="hover:text-[#214F3C] transition">
                  Tentang
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-[#214F3C] transition">
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  to="/katalog-skill"
                  className="hover:text-[#214F3C] transition"
                >
                  Katalog Skill
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-[#214F3C] transition">
                  Profil
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default AboutScreen;