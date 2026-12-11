import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { ArrowLeft, UserRound, Save } from "lucide-react";

import NavBar from "../components/navbar";
import { useAuthUser } from "../hooks/useAuthUser";
import { supabase } from "../lib/supabase";

function EditProfileScreen() {
  const { user, loading: authLoading } = useAuthUser();
  const [nameError, setNameError] = useState("");

  const [fullName, setFullName] = useState(null);
  const currentFullName = fullName ?? user?.user_metadata?.full_name ?? "";
  const [saving, setSaving] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Menyimpan perubahan profil
  const handleSaveProfile = async (e) => {
    e.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");
    setNameError("");

    // Validasi nama
    if (!currentFullName.trim()) {
      setNameError("Nama wajib diisi.");
      return;
    }

    if (currentFullName.trim().length < 2) {
      setNameError("Nama minimal 2 karakter.");
      return;
    }

    if (currentFullName.trim().length > 70) {
      setNameError("Nama maksimal 70 karakter.");
      return;
    }

    try {
      setSaving(true);

      const { data, error } = await supabase.auth.updateUser({
        data: {
          ...(user.user_metadata ?? {}),
          full_name: currentFullName.trim(),
        },
      });

      if (error) {
        throw error;
      }

      // Perbarui nama pada input
      setFullName(data.user.user_metadata.full_name);

      setSuccessMessage("Profil berhasil diperbarui.");
    } catch (error) {
      console.error("Edit profile error:", error);

      setErrorMessage(
        error.message || "Terjadi kesalahan saat memperbarui profil.",
      );
    } finally {
      setSaving(false);
    }
  };

  // Menunggu data pengguna
  if (authLoading) {
    return (
      <div className="min-h-screen bg-linear-41 from-white to-gray-300">
        <NavBar />
        <div className="flex justify-center items-center py-32">
          <p className="text-sm text-[#6C7470]">Memuat profil...</p>
        </div>
      </div>
    );
  }

  // Pengguna yang belum login diarahkan ke Login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-linear-41 from-white to-gray-300 font-sans text-[#1E2923]">
      <NavBar />

      <main className="w-full mx-auto px-6 md:px-12 pt-8 pb-14">
        {/* Back Button */}
        <Link
          to="/profile"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white text-[#214F3C] border border-[#214F3C]/20 shadow-2xs text-xs font-semibold hover:bg-gray-50 transition"
        >
          <ArrowLeft size={15} />
          Kembali ke Profil
        </Link>

        {/* Page Heading */}
        <section className="mt-6 mb-7">
          <h1 className="text-3xl font-bold text-[#214F3C]">Edit Profil</h1>

          <p className="text-sm text-[#6C7470] mt-1">
            Perbarui informasi profil akun MaxSkills kamu.
          </p>
        </section>

        {/* Profile Form */}
        <section className="max-w-3xl mx-auto bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {/* Card Header */}
          <div className="bg-linear-to-r from-[#15563C] to-[#2E8059] px-6 md:px-8 py-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-white/15 border border-white/30 flex items-center justify-center">
                <UserRound size={28} className="text-white" />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-white">
                  Informasi Akun
                </h2>

                <p className="text-xs text-white/80 mt-1">
                  Kelola informasi dasar akun kamu.
                </p>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <form
            onSubmit={handleSaveProfile}
            className="px-6 md:px-8 py-7 space-y-6"
            noValidate
          >
            {/* Full Name */}
            <div className="space-y-2">
              <label
                htmlFor="fullName"
                className="block text-sm font-semibold text-[#1E2923]"
              >
                Nama Lengkap
              </label>

              <div className="relative">
                <UserRound
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Masukkan nama lengkap"
                  autoComplete="name"
                  maxLength={70}
                  value={currentFullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setNameError("");
                    setErrorMessage("");
                    setSuccessMessage("");
                  }}
                  onBlur={() => {
                    if (!currentFullName.trim()) {
                      setNameError("Nama wajib diisi");
                    } else if (currentFullName.trim().length < 2) {
                      setNameError("Nama minimal 2 karakter");
                    } else if (currentFullName.trim().length > 70) {
                      setNameError("Nama maksimal 70 karakter");
                    } else {
                      setNameError("");
                    }
                  }}
                  disabled={saving}
                  aria-invalid={!!nameError}
                  className={`w-full rounded-lg border pl-11 pr-4 py-3 text-sm outline-none focus:ring-2 transition disabled:bg-gray-100 ${
                    nameError
                      ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                      : "border-gray-300 focus:border-[#A99A71] focus:ring-[#EEE4B3]"
                  }`}
                />
              </div>

              {/* Error Text */}
              {nameError ? (
                <p className="text-xs text-red-600 ml-1">{nameError}</p>
              ) : (
                <p className="text-xs text-[#8A948E]">
                  Nama lengkap harus terdiri dari 2-70 karakter.
                </p>
              )}
            </div>

            {/* Error Message */}
            {errorMessage && (
              <p
                role="alert"
                className="text-sm text-red-600 text-center bg-red-50 border border-red-100 rounded-lg p-3"
              >
                {errorMessage}
              </p>
            )}

            {/* Success Message */}
            {successMessage && (
              <p
                role="status"
                className="text-sm text-green-700 text-center bg-green-50 border border-green-100 rounded-lg p-3"
              >
                {successMessage}
              </p>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-3 border-t border-gray-200">
              <button
                type="submit"
                disabled={
                  saving ||
                  !currentFullName.trim() ||
                  currentFullName.trim() ===
                    (user.user_metadata?.full_name ?? "").trim()
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-linear-to-r from-[#C79D45] via-[#EAC75F] to-[#C79D45] hover:from-[#A98235] hover:via-[#D1AC48] hover:to-[#A98235] text-white text-sm font-semibold shadow-sm transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save size={17} />
                {saving ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default EditProfileScreen;
