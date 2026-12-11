import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import './index.css'
import RegisterScreen from './screens/registerScreen.jsx'
import LoginScreen from './screens/loginScreen.jsx';
import ForgotPasswordScreen from './screens/forgotPasswordScreen.jsx';
import HomeScreen from './screens/homeScreen.jsx';
import AboutScreen from './screens/AboutScreen.jsx';
import ProfileScreen from './screens/ProfileScreen.jsx';
import CatalogScreen from './screens/CatalogScreen.jsx';
import RoadmapScreen from './screens/roadmapScreen.jsx';
import VerifyEmailScreen from './screens/verifyEmailScreen.jsx';
import VerifySuccessScreen from "./screens/VerifySuccessScreen.jsx";
import ResetPasswordScreen from "./screens/resetPasswordScreen.jsx";
import EditProfileScreen from "./screens/editProfileScreen.jsx";
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/" element={<HomeScreen />} />
        <Route path="/register" element={<RegisterScreen />} />
        <Route path="/forgot-password" element={<ForgotPasswordScreen />} />
        <Route path="/verify-success" element={<VerifySuccessScreen />} />
        <Route path="/reset-password" element={<ResetPasswordScreen />} />
        <Route path="/edit-profile" element={<EditProfileScreen />} />

        <Route path="/tentang" element={<AboutScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
        <Route path="/katalog-skill" element={<CatalogScreen />} />
        <Route path="/roadmap/:skillId" element={<RoadmapScreen />} />
        <Route path="/verify-email" element={<VerifyEmailScreen />} />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)