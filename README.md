# MaxSkills - Platform Pembelajaran Skill Profesional

<div align="center">

![MaxSkills Logo](frontend/src/assets/Logo%20MaxSkills%20horizontal.png)

**Platform e-learning interaktif untuk mengembangkan keterampilan profesional dengan roadmap pembelajaran terstruktur**

[![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4.0-646CFF?style=flat&logo=vite)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4.3.5-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-2.120.0-3ECF8E?style=flat&logo=supabase)](https://supabase.com/)

</div>

---

## 📖 Tentang Project

MaxSkills adalah platform pembelajaran online yang dirancang untuk membantu pengguna mengembangkan keterampilan profesional melalui roadmap pembelajaran yang terstruktur. Platform ini menyediakan berbagai skill praktis seperti Microsoft Excel, CapCut, dan Canva dengan materi pembelajaran bertahap, kuis interaktif, dan proyek mandiri.

### ✨ Fitur Utama

- 🎯 **Roadmap Pembelajaran Terstruktur** - Tahapan belajar yang jelas dan terarah
- 📚 **Materi Pembelajaran Bertahap** - Video tutorial, artikel, dan dokumentasi
- 📝 **Kuis Interaktif** - Evaluasi pemahaman dengan sistem poin
- 🎨 **Proyek Mandiri** - Praktik langsung dengan checklist pengerjaan
- 📊 **Progress Tracking** - Monitor perkembangan belajar secara real-time
- 👤 **Manajemen Profil** - Kelola informasi dan lihat pencapaian
- 📱 **Responsive Design** - Tampilan optimal di semua ukuran layar
- 🔐 **Autentikasi Aman** - Login, register, dan reset password

### 🎓 Skill yang Tersedia

| Skill | Kategori | Deskripsi |
|-------|----------|-----------|
| **Microsoft Excel** | Administrasi | Kuasai pengolahan data, rumus, dan analisis untuk kebutuhan kerja |
| **CapCut** | Marketing | Pelajari teknik editing video kreatif dan konten promosi menarik |
| **Canva** | Desain | Pelajari desain grafis dan buat karya visual profesional dengan mudah |

---

## 🏗️ Arsitektur Project

### Tech Stack

**Frontend:**
- **React 19.3.1** - Library UI modern dengan hooks dan functional components
- **React Router DOM 7.18.7** - Routing dan navigation management
- **Vite 8.4.0** - Build tool super cepat dengan HMR
- **Tailwind CSS 4.3.5** - Utility-first CSS framework dengan custom design system
- **Lucide React** - Icon library modern dan lightweight

**Backend:**
- **Supabase** - Backend-as-a-Service (PostgreSQL database, authentication, storage)
- **Supabase Auth** - Manajemen user authentication dan authorization
- **Supabase Storage** - File storage untuk gambar dan dokumen

**Additional Libraries:**
- **Axios** - HTTP client untuk API requests
- **ESLint** - Code quality dan consistency

### Struktur Folder

```
MaxSkills - Etprof/
├── frontend/
│   ├── public/
│   │   ├── downloads/          # File download proyek (zip)
│   │   ├── favicon.svg
│   │   └── icons.svg
│   │
│   ├── src/
│   │   ├── assets/             # Gambar, logo, dan media
│   │   │   ├── hero.png
│   │   │   ├── skillExcel.png
│   │   │   ├── skillCapcut.png
│   │   │   └── skillCanva.png
│   │   │
│   │   ├── components/         # Reusable UI components
│   │   │   ├── navbar.jsx
│   │   │   ├── activeQuiz.jsx
│   │   │   ├── beforeQuiz.jsx
│   │   │   ├── quizResult.jsx
│   │   │   ├── learningProgress.jsx
│   │   │   ├── skillProgress.jsx
│   │   │   ├── requiredAuth.jsx
│   │   │   └── guestRoute.jsx
│   │   │
│   │   ├── screens/            # Page components
│   │   │   ├── homeScreen.jsx
│   │   │   ├── catalogScreen.jsx
│   │   │   ├── roadmapScreen.jsx
│   │   │   ├── learningMaterialScreen.jsx
│   │   │   ├── quizScreen.jsx
│   │   │   ├── projectScreen.jsx
│   │   │   ├── profileScreen.jsx
│   │   │   ├── editProfileScreen.jsx
│   │   │   ├── aboutScreen.jsx
│   │   │   ├── loginScreen.jsx
│   │   │   ├── registerScreen.jsx
│   │   │   ├── forgotPasswordScreen.jsx
│   │   │   ├── resetPasswordScreen.jsx
│   │   │   ├── verifyEmailScreen.jsx
│   │   │   └── verifySuccessScreen.jsx
│   │   │
│   │   ├── hooks/              # Custom React hooks
│   │   │   ├── useAuthUser.js
│   │   │   ├── useUserProgress.js
│   │   │   ├── useRoadmapProgress.js
│   │   │   ├── useCatalogFilter.js
│   │   │   └── [other hooks...]
│   │   │
│   │   ├── data/               # Static data dan content
│   │   │   ├── lessonData.js
│   │   │   ├── quizData.js
│   │   │   ├── projectData.js
│   │   │   └── roadmapData.js
│   │   │
│   │   ├── lib/                # Utility libraries
│   │   │   └── supabase.js     # Supabase client config
│   │   │
│   │   ├── App.jsx             # Root component dengan routing
│   │   ├── main.jsx            # Entry point
│   │   └── index.css           # Global styles
│   │
│   ├── .env                    # Environment variables
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
└── README.md
```

### Database Schema (Supabase)

**Tables:**
- `profiles` - User profile information
- `user_progress` - Learning progress tracking per skill per user
- `quiz_attempts` - Quiz scores and history
- `roadmap_completion` - Completion status of roadmap stages

---

## 🚀 Getting Started

### Prerequisites

Pastikan sudah terinstall:
- **Node.js** (v18 atau lebih baru)
- **npm** atau **yarn**
- **Git**

### Installation

1. **Clone repository**
   ```bash
   git clone https://github.com/yourusername/maxskills-etprof.git
   cd maxskills-etprof
   ```

2. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Setup environment variables**
   
   Buat file `.env` di folder `frontend/`:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
   ```

4. **Setup Supabase Database**
   
   Jalankan SQL migrations di Supabase SQL Editor:
   - Buat tables: `profiles`, `user_progress`, `quiz_attempts`, `roadmap_completion`
   - Setup authentication policies
   - Upload quiz data dari `frontend/private/seed_question_answer_keys.sql`

5. **Run development server**
   ```bash
   npm run dev
   ```

   Aplikasi akan berjalan di `http://localhost:5173`

### Build untuk Production

```bash
npm run build
npm run preview
```

Build output akan tersimpan di folder `dist/`

---

## 🎨 Design System

### Color Palette

```css
/* Primary Colors */
--primary-dark: #214F3C      /* Hijau tua untuk header & CTA */
--primary-green: #216A4C     /* Hijau medium untuk accent */
--primary-light: #35B86B     /* Hijau terang untuk progress */

/* Secondary Colors */
--secondary-gold: #B28A43    /* Emas untuk badge & highlight */
--secondary-yellow: #F4D45F  /* Kuning untuk current state */

/* Neutral Colors */
--neutral-900: #1E2923       /* Text primary */
--neutral-700: #6C7470       /* Text secondary */
--neutral-500: #84938A       /* Text tertiary */
--neutral-300: #DCE8E1       /* Border & divider */
--neutral-100: #F5F8F6       /* Background light */
```

### Typography

- **Font Family:** Inter (Google Fonts)
- **Headings:** 600-700 weight
- **Body:** 400-500 weight
- **Small text:** 11-14px
- **Base text:** 14-16px
- **Large text:** 18-30px

### Responsive Breakpoints

```css
/* Mobile First Approach */
sm: 640px   /* Tablet */
md: 768px   /* Desktop */
lg: 1024px  /* Large Desktop */
xl: 1280px  /* Extra Large Desktop */
```

---

## 📱 Fitur Detail

### 1. Authentication Flow
- **Register** dengan email & password
- **Login** dengan validasi credentials
- **Forgot Password** via email recovery
- **Email Verification** untuk aktivasi akun
- **Protected Routes** untuk halaman yang memerlukan autentikasi

### 2. Learning Journey
- **Catalog Screen** - Browse dan filter skill berdasarkan kategori
- **Roadmap Screen** - Visualisasi tahapan pembelajaran dengan progress tracking
- **Learning Material** - Video, artikel, dan dokumentasi untuk setiap tahap
- **Quiz System** - Multiple choice dengan feedback instant dan scoring
- **Project Screen** - Proyek mandiri dengan checklist dan file download

### 3. Progress Tracking
- **Real-time Progress** - Update otomatis setelah menyelesaikan tahap
- **Visual Progress Ring** - Circular progress indicator dengan persentase
- **Completion History** - Riwayat tahapan yang sudah diselesaikan
- **Achievement System** - Badge dan status untuk setiap skill

### 4. Profile Management
- **View Profile** - Lihat informasi dan progress overview
- **Edit Profile** - Update nama dan informasi personal
- **Skill Progress** - Detail perkembangan per skill dengan accordion
- **Learning Statistics** - Total tahap selesai dan persentase kemajuan

---

## 🔧 Configuration

### Vite Config
```javascript
// vite.config.js
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true
  }
})
```

### Tailwind Config
Custom configuration dengan utility classes dan responsive design system.

### ESLint Config
Code quality rules untuk React dan JavaScript modern.

---

## 🧪 Development Guide

### Code Style

- **Functional Components** dengan hooks
- **Separation of Concerns** - Logic di hooks, UI di components
- **Responsive First** - Mobile-first responsive design
- **Semantic HTML** - Gunakan tag yang tepat untuk accessibility
- **Clean Code** - Naming yang jelas dan consistent

### Custom Hooks Pattern

```javascript
// Example: useAuthUser.js
export function useAuthUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // ... business logic
  
  return { user, fullName, loading };
}
```

### Component Structure

```javascript
// Screen Component
function HomeScreen() {
  // 1. Hooks
  const navigate = useNavigate();
  const { user } = useAuthUser();
  
  // 2. Event Handlers
  const handleClick = () => { ... };
  
  // 3. Render
  return (
    <div>
      {/* JSX */}
    </div>
  );
}
```

---

## 🐛 Troubleshooting

### Common Issues

**1. Supabase Connection Error**
```
Error: Invalid API key
```
**Solution:** Periksa `.env` file dan pastikan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY` sudah benar.

**2. Build Error**
```
Error: Cannot find module
```
**Solution:** Hapus `node_modules` dan `package-lock.json`, lalu jalankan `npm install` lagi.

**3. Authentication Not Working**
```
Error: User session expired
```
**Solution:** Clear browser storage/cookies dan login kembali.

---

## 📈 Future Improvements

### Roadmap

- [ ] **Certificate System** - Generate certificate setelah menyelesaikan skill
- [ ] **Gamification** - Points, badges, dan leaderboard
- [ ] **Social Features** - Share progress ke social media
- [ ] **Discussion Forum** - Community discussion per skill
- [ ] **Admin Dashboard** - Manage content dan user analytics
- [ ] **More Skills** - Tambah skill baru (PowerPoint, Photoshop, dll)
- [ ] **Mobile App** - Native mobile app dengan React Native
- [ ] **AI Assistant** - Chatbot untuk membantu pembelajaran
- [ ] **Live Mentoring** - Video call dengan mentor
- [ ] **Company Dashboard** - Track employee learning progress

---

## 👥 Contributing

Contributions are welcome! Silakan:

1. Fork repository ini
2. Buat branch baru (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

---

## 📄 License

Project ini dibuat untuk keperluan **Project Etika Profesi**.

---

## 👨‍💻 Authors

**Tim MaxSkills**
- UI/UX Design
- Frontend Development
- Backend Integration
- Content Creation

---

## 📞 Contact & Support

Untuk pertanyaan atau bantuan:
- **Email:** support@maxskills.com
- **GitHub Issues:** [Create an issue](https://github.com/yourusername/maxskills-etprof/issues)

---

<div align="center">

**Made with ❤️ by MaxSkills Team**

⭐ Star this repo if you find it useful!

</div>