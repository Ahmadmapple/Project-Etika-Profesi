
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthUser } from "../hooks/useAuthUser";

function GuestRoute() {
  const { user, loading } = useAuthUser();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-gray-300 flex items-center justify-center font-sans">
        <p className="text-sm text-[#6C7470]">
          Memeriksa sesi pengguna...
        </p>
      </div>
    );
  }

  // Jika sudah login, jangan tampilkan Login/Register
  if (user) {
    return (
      <Navigate
        to={location.state?.from || "/"}
        replace
      />
    );
  }

  // Jika belum login, tampilkan halaman Login/Register
  return <Outlet />;
}

export default GuestRoute;
