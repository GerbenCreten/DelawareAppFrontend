import Home from "./pages/Home"
import MachineDetails from "./pages/MachineDetailsPage"
import MachineList from "./pages/MachineList"
import MaintenanceReportPage from "./pages/MaintenanceReportPage"
import Login from "./pages/Login"
import { Routes, Route } from "react-router-dom"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/machinelist" element={<MachineList />} />
      <Route path="/machine/:machineId" element={<MachineDetails />} />
      <Route path="/maintenance/:id" element={<MaintenanceReportPage />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}
 
export default App;


