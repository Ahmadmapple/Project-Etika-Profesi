import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useAuthUser } from "../hooks/useAuthUser";
import { useSessionExpiry } from "../hooks/useSessionExpiry";

function RequireAuth() {
  const { user, loading } = useAuthUser();
  const location = useLocation();

  const { isSessionChecked, isExpired } = useSessionExpiry(user?.id, loading);

  // Tunggu pemeriksaan autentikasi.
  if (loading) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-gray-300 flex items-center justify-center font-sans">
        <p className="text-sm text-[#6C7470]">Memeriksa sesi pengguna...</p>
      </div>
    );
  }

  // Jika belum login, arahkan ke halaman login.
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Pastikan sesi pengguna sudah diperiksa.
  if (!isSessionChecked) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-gray-300 flex items-center justify-center font-sans">
        <p className="text-sm text-[#6C7470]">Memeriksa sesi pengguna...</p>
      </div>
    );
  }

  // Jika masa login habis.
  if (isExpired) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}

export default RequireAuth;
