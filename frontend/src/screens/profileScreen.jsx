import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  FileSpreadsheet,
  Clapperboard,
  Palette,
} from "lucide-react";
import { useAuthUser } from "../hooks/useAuthUser";
import NavBar from "../components/navbar";

function ProfileScreen() {
  // Menentukan accordion yang sedang terbuka
  const [openSkills, setOpenSkills] = useState({
    capcut: true,
  });
  const { fullName } = useAuthUser();

  // Data keterampilan dan materi
  const skills = [
    {
      id: "excel",
      name: "Mahir Microsoft Excel",
      completed: 1,
      total: 11,
      icon: FileSpreadsheet,
      iconColor: "text-green-700",
      iconBg: "bg-green-100",
      lessons: ["Pengenalan Microsoft Excel"],
    },
    {
      id: "capcut",
      name: "Kuasai CapCut",
      completed: 6,
      total: 10,
      icon: Clapperboard,
      iconColor: "text-purple-700",
      iconBg: "bg-purple-100",
      lessons: [
        "Persiapan Aplikasi (Desktop/HP), Folder Footage & Rasio Proyek",
        "Pengenalan Timeline Multi-Track & Teknik Dasar Cutting",
        "Pengaturan Ritme Video (Pacing) & Transisi Halus",
        "Penggunaan Overlay, B-Roll & Picture-in-Picture (PiP)",
        "Teknik Keyframe Dasar (Smooth Zoom, Panning & Gerak Objek)",
        "Pembersihan Latar Belakang (Auto Cutout & Chroma Key / Green Screen)",
      ],
      stages: ["00", "01", "02", "04", "05", "06"],
    },
    {
      id: "canva",
      name: "Pandai Desain Canva",
      completed: 10,
      total: 10,
      icon: Palette,
      iconColor: "text-blue-700",
      iconBg: "bg-blue-100",
      lessons: [
        "Pengenalan Canva",
        "Mengenal Workspace dan Fitur Canva",
        "Dasar-Dasar Desain Grafis",
        "Penggunaan Elemen dan Template",
        "Mengatur Teks dan Tipografi",
        "Menggunakan Warna dan Komposisi",
        "Mengolah Gambar dan Ilustrasi",
        "Membuat Desain Presentasi",
        "Membuat Konten Media Sosial",
        "Mengekspor dan Membagikan Desain",
      ],
    },
  ];

  // Total materi yang telah diselesaikan
  const totalCompleted = skills.reduce(
    (total, skill) => total + skill.completed,
    0,
  );

  // Membuka atau menutup accordion
  const toggleSkill = (id) => {
    setOpenSkills((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="min-h-screen bg-linear-41 from-white to-gray-300 overflow-hidden font-sans">
      <NavBar />

      <main className="px-6 md:px-12 pt-10 pb-14">
        <section className="mb-6">
          <h1 className="text-3xl font-bold text-[#214F3C]">Profil</h1>

          <p className="text-sm text-[#6C7470] mt-1">
            Kelola profil dan lihat perkembangan belajarmu.
          </p>
        </section>

        <section className="w-full min-h-33.75 rounded-2xl border border-[#B58B35] bg-linear-to-r from-[#15563E] to-[#2E8059] px-7 md:px-10 py-7 flex items-center justify-between gap-4 mb-9">
          <div>
            <p className="text-[11px] font-semibold tracking-widest text-[#F3D99B] uppercase mb-1">
              Nama Tampilan
            </p>

            <h2 className="text-3xl font-semibold text-white">{fullName}</h2>
          </div>

          <Link
            to="/edit-profile"
            className="bg-white text-[#214F3C] text-sm font-semibold px-5 py-3 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
          >
            Edit profil
          </Link>
        </section>

        <section>
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-2xl font-semibold text-[#285A46]">
                Keterampilan
              </h2>

              <p className="text-sm text-[#6C7470] mt-1">
                Pilih skill untuk melihat materi yang sudah kamu selesaikan.
              </p>
            </div>

            <span className="shrink-0 bg-[#EEF5F0] border border-[#D4E2D8] text-[#214F3C] text-xs font-medium px-3 py-2 rounded-full">
              {totalCompleted} materi selesai
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {skills.map((skill) => {
              const Icon = skill.icon;
              const isOpen = !!openSkills[skill.id];

              return (
                <div
                  key={skill.id}
                  className="bg-white rounded-xl border border-[#E4E8E5] shadow-[0_5px_15px_rgba(0,0,0,0.07)] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleSkill(skill.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between px-5 py-3.5 text-left hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-18 h-12 rounded-lg flex items-center justify-center shrink-0 ${skill.iconBg}`}
                      >
                        <Icon size={27} className={skill.iconColor} />
                      </div>

                      <div>
                        <h3 className="text-base font-semibold text-[#285A46]">
                          {skill.name}
                        </h3>

                        <p className="text-xs text-[#6C7470] mt-0.5">
                          {skill.completed} dari {skill.total} materi selesai
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      size={16}
                      className={`text-[#285A46] transition-transform duration-200 shrink-0 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-3">
                      <div className="border-t border-[#E5EAE6]">
                        {skill.lessons.map((lesson, index) => (
                          <div
                            key={index}
                            className="min-h-10.75 flex items-center gap-3 border-b border-[#E5EAE6] last:border-b-0 py-2"
                          >
                            <span className="shrink-0 bg-[#EEF5F0] text-[#285A46] text-[10px] font-semibold px-2 py-1 rounded">
                              Tahap{" "}
                              {skill.stages?.[index] ??
                                String(index).padStart(2, "0")}
                            </span>

                            <p className="text-sm text-[#26342D]">{lesson}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}

export default ProfileScreen;
