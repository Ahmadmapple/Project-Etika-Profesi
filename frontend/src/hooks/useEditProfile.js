import { useState } from "react";
import { supabase } from "../lib/supabase";

// ==========================================
// HOOK: useEditProfile
//
// Mengelola form edit profil:
//   - State nama, error per-field, loading, pesan sukses/error
//   - Validasi nama (panjang 2–70 karakter)
//   - handleSaveProfile: panggil Supabase auth.updateUser
// ==========================================

export function useEditProfile(user) {
  const [fullName, setFullName] = useState(null);
  const currentFullName = fullName ?? user?.user_metadata?.full_name ?? "";

  const [nameError, setNameError] = useState("");
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const validateName = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return "Nama wajib diisi";
    if (trimmed.length < 2) return "Nama minimal 2 karakter";
    if (trimmed.length > 70) return "Nama maksimal 70 karakter";
    return "";
  };

  const handleBlur = () => {
    setNameError(validateName(currentFullName));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setNameError("");

    const error = validateName(currentFullName);
    if (error) { setNameError(error); return; }

    try {
      setSaving(true);

      const { data, error: updateError } = await supabase.auth.updateUser({
        data: {
          ...(user.user_metadata ?? {}),
          full_name: currentFullName.trim(),
        },
      });

      if (updateError) throw updateError;

      setFullName(data.user.user_metadata.full_name);
      setSuccessMessage("Profil berhasil diperbarui.");
    } catch (err) {
      console.error("Edit profile error:", err);
      setErrorMessage(
        err.message || "Terjadi kesalahan saat memperbarui profil.",
      );
    } finally {
      setSaving(false);
    }
  };

  return {
    fullName: currentFullName,
    setFullName,
    nameError,
    setNameError,
    saving,
    errorMessage,
    setErrorMessage,
    successMessage,
    setSuccessMessage,
    handleBlur,
    handleSaveProfile,
  };
}
