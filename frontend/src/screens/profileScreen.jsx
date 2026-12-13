import { useAuthUser } from "../hooks/useAuthUser";
import { useUserProgress } from "../hooks/useUserProgress";

import NavBar from "../components/navbar";
import SkillProgress from "../components/skillProgress";

function ProfileScreen() {
  const { user, fullName, loading: authLoading } = useAuthUser();
  const {
    profileSkills,
    loading: progressLoading,
    error: progressError,
  } = useUserProgress(user?.id, authLoading);

  return (
    <div className="min-h-screen bg-linear-41 from-white to-gray-300 overflow-hidden font-sans">
      <NavBar />

      <main className="px-4 sm:px-6 md:px-12 pt-6 sm:pt-8 md:pt-10 pb-10 sm:pb-12 md:pb-14">
        <section className="mb-5 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#214F3C]">Profil</h1>

          <p className="text-xs sm:text-sm text-[#6C7470] mt-1">
            Kelola profil dan lihat perkembangan belajarmu.
          </p>
        </section>

        {/* INFORMASI PROFIL */}
        <section className="w-full rounded-xl sm:rounded-2xl border border-[#B58B35] bg-linear-to-r from-[#15563E] to-[#2E8059] px-4 sm:px-6 md:px-10 py-5 sm:py-6 md:py-7 flex flex-col sm:flex-row items-start sm:items-center justify-start sm:justify-between gap-3 sm:gap-4 mb-7 sm:mb-8 md:mb-9">
          <div>
            <p className="text-[9px] sm:text-[10px] md:text-[11px] font-semibold tracking-widest text-[#F3D99B] uppercase mb-1">
              Nama Tampilan
            </p>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white">{fullName}</h2>
          </div>

          <a
            href="/edit-profile"
            className="bg-white text-[#214F3C] text-xs sm:text-sm font-semibold px-4 py-2 sm:px-5 sm:py-3 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
          >
            Edit profil
          </a>
        </section>

        {/* PERKEMBANGAN KETERAMPILAN */}
        <SkillProgress
          skills={profileSkills}
          loading={progressLoading}
          error={progressError}
        />
      </main>
    </div>
  );
}

export default ProfileScreen;
