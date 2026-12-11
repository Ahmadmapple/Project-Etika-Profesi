import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import "./index.css";

// Pages
import RegisterScreen from "./screens/registerScreen.jsx";
import LoginScreen from "./screens/loginScreen.jsx";
import ForgotPasswordScreen from "./screens/forgotPasswordScreen.jsx";
import HomeScreen from "./screens/homeScreen.jsx";
import AboutScreen from "./screens/AboutScreen.jsx";
import ProfileScreen from "./screens/ProfileScreen.jsx";
import CatalogScreen from "./screens/CatalogScreen.jsx";
import RoadmapScreen from "./screens/roadmapScreen.jsx";
import QuizScreen from "./screens/quizScreen.jsx";
import VerifyEmailScreen from "./screens/verifyEmailScreen.jsx";
import VerifySuccessScreen from "./screens/VerifySuccessScreen.jsx";
import ResetPasswordScreen from "./screens/resetPasswordScreen.jsx";
import EditProfileScreen from "./screens/editProfileScreen.jsx";
import LearningMaterialScreen from "./screens/learningMaterialScreen.jsx";
import ProjectScreen from "./screens/projectScreen.jsx";

// Route Guards
import GuestRoute from "./components/guestRoute.jsx";
import RequireAuth from "./components/requiredAuth.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* =================================
            PUBLIC PAGES
        ================================= */}

        <Route path="/" element={<HomeScreen />} />
        <Route path="/katalog-skill" element={<CatalogScreen />} />
        <Route path="/tentang" element={<AboutScreen />} />

        {/* =================================
            GUEST ONLY PAGES
        ================================= */}

        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/register" element={<RegisterScreen />} />
        </Route>

        {/* =================================
            EMAIL & PASSWORD RECOVERY
        ================================= */}

        <Route path="/forgot-password" element={<ForgotPasswordScreen />} />
        <Route path="/verify-email" element={<VerifyEmailScreen />} />
        <Route path="/verify-success" element={<VerifySuccessScreen />} />
        <Route path="/reset-password" element={<ResetPasswordScreen />} />

        {/* =================================
            PROTECTED PAGES
        ================================= */}

        <Route element={<RequireAuth />}>
          <Route path="/roadmap/:skillId" element={<RoadmapScreen />} />
          <Route
            path="/roadmap/:skillId/quiz/:quizId"
            element={<QuizScreen />}
          />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/edit-profile" element={<EditProfileScreen />} />
          <Route
            path="/roadmap/:skillId/:stepId"
            element={<LearningMaterialScreen />}
          />
          <Route path="/project/:skillId" element={<ProjectScreen />} />
        </Route>

        {/* =================================
            PAGE NOT FOUND
        ================================= */}

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);