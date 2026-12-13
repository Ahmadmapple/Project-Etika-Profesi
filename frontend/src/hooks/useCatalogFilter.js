import { useState } from "react";

// ==========================================
// HOOK: useCatalogFilter
//
// Mengelola pencarian dan filter kategori katalog skill (pure client-side):
//   - State searchQuery dan selectedCategory
//   - filteredSkills: hasil filter dari daftar skill yang diberikan
// ==========================================

export function useCatalogFilter(skills = []) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const filteredSkills = skills.filter((skill) => {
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

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredSkills,
  };
}
