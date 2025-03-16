import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import Home from "./pages/Home";
import MachineDetails from "./pages/MachineDetailsPage";
import MachineList from "./pages/MachineList";
import MaintenanceReportPage from "./pages/MaintenanceReportPage";
import SelectSitePage from "./pages/SelectSitePage";
import NotFoundPage from "./pages/NotFound";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import PrivateRoute from "./components/PrivateRoute";
import RequireSite from "./components/RequireSite";
import Header from "./components/Header";
import Kpi from "./pages/Kpi";
import AdminPanel from "./pages/AdminPanel";

function App() {
  const location = useLocation();
  const hideLogoutButtonPages = ["/login", "/forgotpassword"];
  const hideLogoutButton = hideLogoutButtonPages.includes(location.pathname);

  return (
    <>
      <Toaster position="bottom-right" richColors />
      <Header hideLogoutButton={hideLogoutButton} />
      <Routes>
        <Route path="/" element={<Navigate to="/selectsite" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgotpassword" element={<ForgotPassword />} />
        <Route path="*" element={<NotFoundPage />} />

        <Route element={<PrivateRoute />}>
          <Route path="/home" element={<Home />} />
          <Route path="/selectsite" element={<SelectSitePage />} />

          <Route element={<RequireSite />}>
            <Route path="/machinelist" element={<MachineList />} />
          </Route>

          <Route path="/machine/:machineId" element={<MachineDetails />} />
          <Route path="/maintenance/:id" element={<MaintenanceReportPage />} />
          <Route path="/kpi" element={<Kpi />} />
          <Route path="/AdminPanel" element={<AdminPanel />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
