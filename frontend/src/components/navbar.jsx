import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import logoHorizontal from "../assets/Logo MaxSkills horizontal.png";
import { ChevronDown, UserRound, LogOut } from "lucide-react";
import { useAuthUser } from "../hooks/useAuthUser";
import { supabase } from "../lib/supabase";

function NavBar() {
  const { fullName, loading } = useAuthUser();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);
  const navItems = [
    { name: "Beranda", path: "/" },
    { name: "Katalog Skill", path: "/katalog-skill" },
    { name: "Tentang", path: "/tentang" },
  ];

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    let signedOut = false;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        signedOut = true;
        navigate("/login", { replace: true });
      }
    });

    try {
      const { error } = await supabase.auth.signOut({
        scope: "local",
      });

      if (error) {
        if (signedOut) {
          console.warn("Logout warning:", error);
        } else {
          throw error;
        }
      }

      // Fallback jika event tidak terpanggil
      if (!signedOut && !error) {
        navigate("/login", { replace: true });
      }
    } catch (error) {
      console.error("Logout error:", error);

      if (!signedOut) {
        alert("Terjadi kesalahan saat logout. Silakan coba lagi.");
      }
    } finally {
      subscription.unsubscribe();

      if (!signedOut) {
        setLoggingOut(false);
      }
    }
  };

  return (
    <nav className="w-full h-16 bg-white grid grid-cols-[auto_minmax(0,1fr)_minmax(0,110px)] sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,180px)] items-center gap-2 px-4 sm:px-6 lg:px-11 font-sans shadow-sm">
      {/* Logo */}
      <Link to="/" className="shrink-0">
        <img
          src={logoHorizontal}
          alt="MaxSkills Logo"
          className="w-28 sm:w-36 h-auto"
        />
      </Link>

      {/* Navigation */}
      <ul className="flex items-center justify-center gap-3 sm:gap-7 lg:gap-16 h-full min-w-0 whitespace-nowrap text-xs sm:text-sm">
        {navItems.map((item) => (
          <li key={item.name} className="h-full">
            <NavLink
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `h-full flex items-center px-1 border-b-2 transition-colors duration-200 ${
                  isActive
                    ? "border-[#C4A453] text-[#214F3C]"
                    : "border-transparent text-[#6C7470] hover:text-[#214F3C]"
                }`
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* User Dropdown */}
      <div className="relative min-w-0 w-full max-w-[110px] sm:max-w-[180px] justify-self-end">
        <button
          type="button"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          title={loading ? "Memuat..." : fullName}
          className="w-full min-w-0 flex items-center justify-end gap-1 px-1 sm:px-3 py-2 text-[#214F3C] text-xs sm:text-sm hover:bg-gray-50 rounded-md transition-colors duration-200 cursor-pointer"
        >
          <span className="min-w-0 truncate whitespace-nowrap">
            {loggingOut ? "Keluar..." : loading ? "Memuat..." : fullName}
          </span>

          <ChevronDown
            size={16}
            className={`shrink-0 transition-transform duration-200 ${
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
                setIsDropdownOpen(false);
                handleLogout();
              }}
              disabled={loggingOut}
              className="w-full flex items-center gap-3 px-6 py-3 text-sm text-[#D60303] hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50"
            >
              <LogOut size={16} />
              <span>{loggingOut ? "Keluar..." : "Keluar"}</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
