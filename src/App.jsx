import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./auth";
import { RequireAuth } from "./guards";
import AppShell from "./components/AppShell";
import Splash from "./pages/Splash";
import Onboarding from "./pages/Onboarding";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ProfileSetup from "./pages/ProfileSetup";
import SetupComplete from "./pages/SetupComplete";
import Home from "./pages/Home";
import Specialists from "./pages/Specialists";
import SpecialistDetail from "./pages/SpecialistDetail";
import Search from "./pages/Search";
import Recent from "./pages/Recent";
import Tips from "./pages/Tips";
import TipDetail from "./pages/TipDetail";
import Health from "./pages/Health";
import Emergency from "./pages/Emergency";
import Premium from "./pages/Premium";
import ProfilePage from "./pages/Profile";
import Chat from "./pages/Chat";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/profile-setup" element={<ProfileSetup />} />
          <Route path="/setup-complete" element={<SetupComplete />} />
          <Route element={<RequireAuth />}>
            <Route path="/app" element={<AppShell />}>
              <Route index element={<Navigate to="home" replace />} />
              <Route path="home" element={<Home />} />
              <Route path="specialists" element={<Specialists />} />
              <Route path="specialists/:id" element={<SpecialistDetail />} />
              <Route path="search" element={<Search />} />
              <Route path="recent" element={<Recent />} />
              <Route path="tips" element={<Tips />} />
              <Route path="tips/:id" element={<TipDetail />} />
              <Route path="health" element={<Health />} />
              <Route path="emergency" element={<Emergency />} />
              <Route path="premium" element={<Premium />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route path="chat" element={<Chat />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
