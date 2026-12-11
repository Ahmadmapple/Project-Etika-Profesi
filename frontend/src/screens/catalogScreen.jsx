import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import NavBar from "../components/navbar";
import skillExcel from "../assets/skillExcel.png";
import skillCapcut from "../assets/skillCapcut.png";
import skillCanva from "../assets/skillCanva.png";

const CATEGORIES = ["Semua", "Administrasi", "Desain", "Marketing"];

const CATALOG_SKILLS = [
  {
    id: "excel",
    title: "Mahir Microsoft Excel",
    category: "Administrasi",
    description:
      "Kuasai Microsoft Excel, pengolahan data, dan rumus untuk kebutuhan kerja.",
    image: skillExcel,
    route: "/roadmap/excel",
  },
  {
    id: "capcut",
    title: "Kuasai Capcut",
    category: "Marketing",
    description:
      "Pelajari teknik editing video kreatif dan konten promosi yang menarik.",
    image: skillCapcut,
    route: "/roadmap/capcut",
  },
  {
    id: "canva",
    title: "Pandai Desain Canva",
    category: "Desain",
    description:
      "Pelajari dasar desain grafis dan buat karya visual profesional dengan mudah.",
    image: skillCanva,
    route: "/roadmap/canva",
  },
];

function CatalogScreen() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const filteredSkills = CATALOG_SKILLS.filter((skill) => {
    const matchesCategory =
      selectedCategory === "Semua" || skill.category === selectedCategory;
    const keyword = searchQuery.trim().toLowerCase();
    const matchesSearch =
      keyword === "" ||
      skill.title.toLowerCase().includes(keyword) ||
      skill.description.toLowerCase().includes(keyword) ||
      skill.category.toLowerCase().includes(keyword);

    return matchesCategory && matchesSearch;
  });

  const handleOpenSkill = (route) => {
    navigate(route);
  };

  return (
    <div className="w-full min-h-screen bg-linear-41 from-white to-gray-300 font-sans text-[#1E2923]">
      <NavBar />

      <main className="w-full mx-auto px-6 md:px-10 py-6 space-y-6 pb-12">
        {/* Banner Hijau Katalog Skill */}
        <section className="w-full rounded-md bg-linear-to-r from-[#15563C] via-[#216B4C] to-[#2D7956] text-white px-7 py-8 shadow-xs">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Temukan <span className="text-[#FFCB0D]"> Skill mu </span> dari
            sekarang
          </h1>
          <p className="text-xs md:text-sm text-white/90 mt-1.5 max-w-2xl leading-relaxed">
            Pilih keterampilan praktis yang paling sesuai dengan kebutuhan
            kariermu dan mulai belajar secara bertahap melalui roadmap terarah.
          </p>
        </section>

        {/* Kotak Pencarian (Lebar mengikuti kotak hijau di atas) */}
        <section className="space-y-4">
          <div className="relative w-full">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6C7470]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari skill yang ingin Anda pelajari..."
              className="w-full bg-white border border-gray-200 rounded-md pl-11 pr-4 py-3 text-sm text-[#1E2923] placeholder:text-[#8E9692] focus:outline-none focus:border-[#214F3C] shadow-2xs transition"
            />
          </div>

          {/* Filter Kategori (Lebar merata mengikuti baris penuh) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`w-full py-2.5 px-4 rounded-md text-xs sm:text-sm font-semibold transition cursor-pointer text-center ${
                    isActive
                      ? "bg-[#214F3C] text-white shadow-2xs"
                      : "bg-white text-[#6C7470] border border-gray-200 hover:border-[#214F3C]/40 hover:text-[#214F3C]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </section>

        {/* Grid Kartu Skill */}
        <section>
          {filteredSkills.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch">
              {filteredSkills.map((skill) => (
                <div
                  key={skill.id}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col h-full group"
                >
                  {/* Skill Image */}
                  <div className="w-full h-45 shrink-0 bg-gray-100 overflow-hidden">
                    <img
                      src={skill.image}
                      alt={skill.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>

                  {/* Skill Information */}
                  <div className="p-4 flex flex-col flex-1">
                    {/* Category Badge */}
                    <span className="inline-block w-fit text-[11px] font-semibold px-2.5 py-0.5 rounded-sm bg-[#214F3C]/10 text-[#214F3C]">
                      {skill.category}
                    </span>

                    {/* Skill Title */}
                    <h2 className="text-base font-semibold text-[#1E2923] mt-2">
                      {skill.title}
                    </h2>

                    {/* Skill Description */}
                    <p className="text-xs text-[#6C7470] mt-1.5 leading-relaxed">
                      {skill.description}
                    </p>

                    {/* Start Learning Button */}
                    <button
                      type="button"
                      onClick={() => handleOpenSkill(skill.route)}
                      className="w-full mt-auto pt-3 cursor-pointer"
                    >
                      <span className="w-full h-7.5 rounded-md flex items-center justify-center text-xs font-semibold text-white bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] transition-all">
                        Mulai Belajar
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-md p-10 text-center space-y-2">
              <p className="text-sm font-semibold text-[#1E2923]">
                Skill tidak ditemukan
              </p>

              <p className="text-xs text-[#6C7470]">
                Coba gunakan kata kunci lain atau pilih kategori
                &quot;Semua&quot;.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default CatalogScreen;
