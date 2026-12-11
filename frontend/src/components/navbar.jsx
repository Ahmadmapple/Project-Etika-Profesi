import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import logoHorizontal from "../assets/Logo MaxSkills horizontal.png";
import { ChevronDown, UserRound, LogOut } from "lucide-react";
import { useAuthUser } from "../hooks/useAuthUser";

function NavBar() {
  const { fullName, loading } = useAuthUser();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const navItems = [
    { name: "Beranda", path: "/" },
    { name: "Katalog Skill", path: "/katalog-skill" },
    { name: "Tentang", path: "/tentang" },
  ];

  return (
    <nav className="bg-white w-full h-16 flex justify-between px-11 center items-center font-sans shadow-sm">
      <Link to="/">
        <img
          src={logoHorizontal}
          alt="MaxSkills Logo"
          className="w-36 h-auto"
        />
      </Link>

      <ul className="flex items-center gap-16 h-full">
        {navItems.map((item) => (
          <li key={item.name} className="h-full">
            <NavLink
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `h-full flex items-center px-1 border-b-2 transition-colors duration-200 ${isActive ? "border-[#C4A453] text-[#214F3C]" : "border-transparent text[#6C7470] hover:text-[#214F3C]"}`
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="relative hover:cursor-pointer">
        <button
          type="button"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="hover:cursor-pointer flex items-center gap-1 px-3 py-2 text-[#214F3C] text-sm hover:bg-gray-50 rounded-md transition-colors duration-200"
        >
          {loading ? (
            <span>Pengguna</span>
          ) : (
            <span>{fullName}</span>
          )}
          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${
              isDropdownOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isDropdownOpen && (
          <div className="absolute right-0 top-full mt-2 w-48 bg-white shadow-lg border border-gray-100 rounded-sm z-50 py-2">
            <Link
              to="/profile"
              onClick={() => setIsDropdownOpen(false)}
              className="flex items-center gap-3 px-6 py-3 text-sm text-[#214F3C] hover:bg-gray-50 transition-colors"
            >
              <UserRound size={16} />
              <span>Profil</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                setIsDropdownOpen(false); //add logout
              }}
              className="hover:cursor-pointer w-full flex items-center gap-3 px-6 py-3 text-sm text-[#D60303] hover:bg-gray-50 transition-colors"
            >
              <LogOut size={16} />
              <span>Keluar</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
