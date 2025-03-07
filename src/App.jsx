import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MachineDetails from "./pages/MachineDetailsPage";
import MachineList from "./pages/MachineList";
import MaintenanceReportPage from "./pages/MaintenanceReportPage";
import SelectSitePage from "./pages/SelectSitePage";
import LayoutWithHeader from "./components/LayoutWithHeader"; 
import NotFoundPage from "./pages/NotFound";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import AdminPanel from "./pages/AdminPanel";
import AddUser from "./pages/AddUser";

function App() {
  return (
    <Routes>
      <Route element={<LayoutWithHeader />}>
        <Route path="/home" element={<Home />} />
        <Route path="/selectsite" element={<SelectSitePage />} />
        <Route path="/machinelist" element={<MachineList />} />
        <Route path="/machine/:machineId" element={<MachineDetails />} />
        <Route path="/maintenance/:id" element={<MaintenanceReportPage />} />
        <Route path="/AdminPanel" element={<AdminPanel />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
