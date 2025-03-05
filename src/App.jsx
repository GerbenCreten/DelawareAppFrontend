import Home from "./pages/Home"
import MachineDetails from "./pages/MachineDetailsPage"
import MachineList from "./pages/MachineList"
import MaintenanceReportPage from "./pages/MaintenanceReportPage"
import SelectSitePage from "./pages/SelectSitePage"
import { Routes, Route } from "react-router-dom"

function App() {
  return (
    <Routes>
      <Route path="/home" element={<Home />} />
      <Route path="/selectsite" element={<SelectSitePage />} />
      <Route path="/machinelist" element={<MachineList />} />
      <Route path="/machine/:machineId" element={<MachineDetails />} />
      <Route path="/maintenance/:id" element={<MaintenanceReportPage />} />
    </Routes>
  )
}

export default App;


