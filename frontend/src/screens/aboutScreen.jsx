import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import NavBar from "../components/navbar";
import tentangBanner from "../assets/tentangBanner.jpg";
import logo from "../assets/Logo_utama_MaxSkills-removebg-preview 1.png";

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
    description: "Kuis dan proyek membantu mengubah teori menjadi kemampuan",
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
    name: "Zaskiah Anggraeni",
  },
];

function AboutScreen() {
  return (
    <div className="min-h-screen w-full flex flex-col font-sans text-[#1E2923]">
      <NavBar />

      <main className="flex-1">
        {/* HERO & PILLARS SECTION */}
        <section className="bg-linear-41 from-white to-[#D1D6D7] px-6 md:px-10 pt-6 pb-10">
          <div className="max-w-350 mx-auto">
            {/* Hero Banner */}
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-67.5 overflow-hidden rounded-xl border border-[#A99A71]/60">
              {/* Hero Text */}
              <div className="bg-linear-to-r from-[#174F39] to-[#22694B] text-white px-7 md:px-8 py-8 lg:py-7 flex flex-col justify-center">
                <p className="text-sm lg:text-base font-medium text-[#F4C95D]">
                  Tentang MaxSkills
                </p>

                <h1 className="mt-3 text-2xl md:text-[28px] lg:text-[34px] xl:text-[40px] font-semibold leading-[1.3] max-w-lg">
                  Skill Praktis untuk masa depan yang kamu pilih sendiri
                </h1>

                <p className="mt-10 text-sm lg:text-base text-white/90 leading-[1.6] max-w-xl">
                  MaxSkills adalah ruang belajar untuk siapa saja yang ingin
                  mengembangkan keterampilan siap kerja. Melalui roadmap yang
                  terarah, materi ringkas, kuis, dan proyek praktik, setiap
                  langkah kecil membawamu lebih dekat ke tujuanmu
                </p>
              </div>

              {/* Hero Image */}
              <div className="min-h-60 lg:min-h-67.5 overflow-hidden">
                <img
                  src={tentangBanner}
                  alt="Peserta mengikuti kegiatan pembelajaran"
                  className="w-full h-full min-h-60 lg:min-h-67.5 object-cover object-center"
                />
              </div>
            </div>

            {/* Three Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 mt-7 px-5 md:px-6">
              {PILLARS.map((item) => (
                <div key={item.number} className="flex flex-col gap-2">
                  <p className="text-lg lg:text-xl font-medium text-[#C79D45]">
                    {item.number}
                  </p>

                  <h2 className="text-base md:text-[17px] lg:text-lg font-semibold text-[#1E2923]">
                    {item.title}
                  </h2>

                  <p className="text-sm lg:text-base text-[#6C7470] leading-relaxed max-w-sm">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CREATORS SECTION */}
        <section className="bg-white px-6 py-7">
          <div className="max-w-250 mx-auto">
            <h2 className="text-center text-xl lg:text-2xl font-semibold text-black">
              Temui Pembuat MaxSkills
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 mt-5">
              {CREATORS.map((creator) => (
                <div
                  key={creator.initials}
                  className="flex flex-col items-center text-center"
                >
                  {/* Creator Initials */}
                  <div className="w-24 h-24 rounded-full bg-[#F4D66F] border-4 border-[#216A4C] flex items-center justify-center">
                    <span className="text-[28px] font-semibold text-[#216A4C]">
                      {creator.initials}
                    </span>
                  </div>

                  {/* Creator Name */}
                  <p className="mt-4 text-sm lg:text-base font-semibold text-black max-w-45 leading-snug">
                    {creator.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CALL TO ACTION SECTION */}
        <section className="bg-linear-41 from-white to-[#D1D6D7] px-6 md:px-10 py-12">
          <div className="max-w-350 mx-auto">
            <div className="min-h-55 rounded-xl border border-[#A99A71]/70 bg-linear-to-r from-[#15563C] via-[#216B4C] to-[#2D7956] flex flex-col items-center justify-center text-center px-6 py-10">
              <p className="text-sm lg:text-base font-semibold text-[#F4D45F]">
                Langkah kecil, masa depan besar
              </p>

              <h2 className="mt-3 text-2xl lg:text-3xl xl:text-4xl font-semibold text-white">
                Mulai Pelajari Keterampilanmu Hari Ini
              </h2>

              <Link
                to="/katalog-skill"
                className="mt-10 w-43 h-9.5 rounded-md bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] text-white flex items-center justify-center gap-3 text-sm lg:text-base font-semibold shadow-sm transition-all duration-300"
              >
                Jelajahi Skill
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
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
    </div>
  );
}

export default AboutScreen;
