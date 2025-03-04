import React from "react";
import { useNavigate } from "react-router-dom"; // React Router voor navigatie
import { Button } from "@/components/ui/button"; // Button van shadcn/ui
import { toast, Toaster } from "sonner"; // Sonner voor notificaties

const MachineDetailPage = () => {
  const navigate = useNavigate();

  // Simuleer machinegegevens (deze komen meestal uit props of een API call)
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
    nextMaintenanceReportId: "1234", // Voeg rapport ID toe
    lastMaintenanceReportId: "5678", // Voeg rapport ID toe
  };

  // Handle navigatie voor "Back"
  const handleBack = () => {
    navigate("/machinelist"); // Terug naar de lijstpagina
  };

  // Handle navigatie naar MaintenanceReportPage
  const goToMaintenanceReport = (reportId) => {
    if (!reportId) {
      toast.error("No report ID is available for this maintenance report.");
      return; // Geen navigatie als het ID leeg is
    }

    navigate(`/maintenance/${reportId}`, {
      state: { machineId: machine.code }, // Stuur de machine-ID mee zodat die beschikbaar is in de onderhoudspagina
    });
  };

  // Handle acties (start / stop machine)
  const handleAction = (action) => {
    toast(`The machine ${machine.code} has been ${action.toLowerCase()}ed.`, {
      description: `Machine ${action} was successfully executed.`,
    });
  };

  return (
    <div className="p-6 bg-gray-100 rounded-2xl flex gap-10">
      <Toaster />

      {/* Linker deel met machine-informatie */}
      <div className="flex-1">
        <Button
          className="mb-6 bg-black text-white"
          onClick={handleBack} // Terugknop
        >
          Back
        </Button>
        <div className="space-y-2">
          <p>
            <span className="font-bold">Site:</span> {machine.site}
          </p>
          <p>
            <span className="font-bold">Code:</span> {machine.code}
          </p>
          <p>
            <span className="font-bold">Location:</span> {machine.location}
          </p>
          <p>
            <span className="font-bold">Product Info:</span>{" "}
            {machine.productInfo}
          </p>
          <p>
            <span className="font-bold">Status:</span> {machine.status}
          </p>
          <p>
            <span className="font-bold">Production Status:</span>{" "}
            {machine.productionStatus}
          </p>
          <p>
            <span className="font-bold">Uptime:</span> {machine.uptime}
          </p>
          <p>
            <span className="font-bold">Technician:</span>{" "}
            {machine.technician}
          </p>
          <p>
            <span className="font-bold">Days Since Last Maintenance:</span>{" "}
            {machine.daysSinceLastMaintenance}
          </p>
        </div>

        {/* Actieknoppen */}
        <div className="flex gap-4 mt-6">
          {/* Start Knop */}
          <Button
            className="bg-green-600 text-white border border-black hover:bg-green-700 hover:border-gray-700"
            onClick={() => handleAction("Start")}
          >
            Start
          </Button>

          {/* Stop Knop */}
          <Button
            className="bg-red-600 text-white border border-black hover:bg-red-700 hover:border-gray-700"
            onClick={() => handleAction("Stop")}
          >
            Stop
          </Button>
        </div>
      </div>

      {/* Rechter deel met onderhoudsdata */}
      <div className="flex-1 space-y-4">
        {/* Navigeren naar volgend onderhoudsrapport */}
        <Button
          variant="outline"
          className="w-full justify-start"
          onClick={() => goToMaintenanceReport(machine.nextMaintenanceReportId)}
        >
          Date Next Maintenance: {machine.nextMaintenance}
        </Button>

        {/* Navigeren naar laatste onderhoudsrapport */}
        <Button
          variant="outline"
          className="w-full justify-start"
          onClick={() => goToMaintenanceReport(machine.lastMaintenanceReportId)}
        >
          Date Last Maintenance: {machine.lastMaintenance}
        </Button>
      </div>
    </div>
  );
};

export default MachineDetailPage;