import { Link } from "react-router-dom";
import { FileSpreadsheet, Clapperboard, Palette } from "lucide-react";
import { useAuthUser } from "../hooks/useAuthUser";
import NavBar from "../components/navbar";
import SkillProgress from "../components/skillProgress";

function ProfileScreen() {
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

        <SkillProgress skills={skills} />
      </main>
    </div>
  );
}

export default ProfileScreen;
