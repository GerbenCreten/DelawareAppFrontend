import React from "react";
import { useNavigate } from "react-router-dom"; // React Router voor navigatie
import { Button } from "@/components/ui/button"; // Button van shadcn/ui
import { toast } from "@/components/ui/use-toast"; // Toast notificatie van shadcn/ui

const MachineDetailPage = () => {
  const navigate = useNavigate();

  // Simuleer machinegegevens (deze komen meestal uit props of een API calls)
  const machine = {
    site: "Aalst",
    code: "MCH-001",
    location: "Groundfloor",
    productInfo: "Spaghetti",
    status: "Online",
    productionStatus: "Healthy",
    uptime: "00:00:00",
    technician: "Hase van Berkel",
    daysSinceLastMaintenance: 54,
    nextMaintenance: "2021-04-07",
    lastMaintenance: "2021-04-07",
  };

  // Handle navigatie voor "Back"
  const handleBack = () => {
    navigate("/"); // Terug naar MachineList-pagina
  };

  // Handle navigatie voor MaintenanceReportPage
  const goToMaintenanceReport = (dateType) => {
    navigate(`/maintenance-report/${machine.code}`, { state: { dateType } });
  };

  // Handle actie notificaties (Start / Stop)
  const handleAction = (action) => {
    toast({
      title: `Machine ${action}`,
      description: `The machine ${machine.code} has been ${action.toLowerCase()}ed.`,
      variant: action === "Start" ? "default" : "destructive",
    });
  };

  return (
    <div className="p-6 bg-red-600 rounded-2xl flex gap-10">
      {/* Linker deel met machine-informatie */}
      <div className="flex-1">
        <Button
          className="mb-6 bg-black text-white"
          onClick={handleBack}
        >
          Back
        </Button>
        <div className="space-y-2">
          <p><span className="font-bold">Site:</span> {machine.site}</p>
          <p><span className="font-bold">Code:</span> {machine.code}</p>
          <p><span className="font-bold">Location:</span> {machine.location}</p>
          <p><span className="font-bold">Product Info:</span> {machine.productInfo}</p>
          <p><span className="font-bold">Status:</span> {machine.status}</p>
          <p><span className="font-bold">Production Status:</span> {machine.productionStatus}</p>
          <p><span className="font-bold">Uptime:</span> {machine.uptime}</p>
          <p>
            <span className="font-bold">Technician:</span> {machine.technician}
          </p>
          <p>
            <span className="font-bold">Days Since Last Maintenance:</span>{" "}
            {machine.daysSinceLastMaintenance}
          </p>
        </div>

        {/* Actieknoppen */}
        <div className="flex gap-4 mt-6">
          <Button
            className="bg-green-600 text-white"
            onClick={() => handleAction("Start")}
          >
            Start
          </Button>
          <Button
            className="bg-red-600 text-white"
            onClick={() => handleAction("Stop")}
          >
            Stop
          </Button>
        </div>
      </div>

      {/* Rechter deel met onderhoudsdagen */}
      <div className="flex-1 space-y-4">
        <Button
          variant="outline"
          className="w-full justify-start"
          onClick={() => goToMaintenanceReport("next")}
        >
          Date Next Maintenance: {machine.nextMaintenance}
        </Button>
        <Button
          variant="outline"
          className="w-full justify-start"
          onClick={() => goToMaintenanceReport("last")}
        >
          Date Last Maintenance: {machine.lastMaintenance}
        </Button>
      </div>
    </div>
  );
};

export default MachineDetailPage;