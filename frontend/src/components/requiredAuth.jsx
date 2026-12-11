
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthUser } from "../hooks/useAuthUser";

function RequireAuth() {
  const { user, loading } = useAuthUser();
  const location = useLocation();

  // Tunggu sampai status login selesai diperiksa
  if (loading) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-gray-300 flex items-center justify-center font-sans">
        <p className="text-sm text-[#6C7470]">
          Memeriksa sesi pengguna...
        </p>
      </div>
    );
  }

  // Jika belum login, arahkan ke Login
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Jika sudah login, tampilkan halaman yang diminta
  return <Outlet />;
}

export default RequireAuth;
