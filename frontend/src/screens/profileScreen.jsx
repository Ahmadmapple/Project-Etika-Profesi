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

      <main className="w-full max-w-350 mx-auto px-6 md:px-12 pt-10 pb-14">
        <section className="mb-6">
          <h1 className="text-3xl lg:text-4xl xl:text-[40px] font-bold text-[#214F3C]">Profil</h1>

          <p className="text-sm lg:text-base text-[#6C7470] mt-1">
            Kelola profil dan lihat perkembangan belajarmu.
          </p>
        </section>

        {/* INFORMASI PROFIL */}
        <section className="w-full min-h-33.75 rounded-2xl border border-[#B58B35] bg-linear-to-r from-[#15563E] to-[#2E8059] px-7 md:px-10 lg:px-12 py-7 lg:py-9 flex flex-col sm:flex-row items-start sm:items-center justify-start sm:justify-between gap-4 mb-9">
          <div>
            <p className="text-[11px] lg:text-xs font-semibold tracking-widest text-[#F3D99B] uppercase mb-1">
              Nama Tampilan
            </p>

            <h2 className="text-3xl lg:text-4xl xl:text-[42px] font-semibold text-white">{fullName}</h2>
          </div>

          <a
            href="/edit-profile"
            className="bg-white text-[#214F3C] text-sm lg:text-base font-semibold px-5 py-3 lg:px-6 lg:py-3.5 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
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
