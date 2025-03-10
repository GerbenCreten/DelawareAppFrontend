import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { toast, Toaster } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import { ChevronLeft, Calendar } from "lucide-react";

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
    nextMaintenanceReportId: "1234",
    lastMaintenanceReportId: "5678",
  };

  // Handle navigatie voor "Back"
  const handleBack = () => {
    navigate("/machinelist");
  };

  // Handle navigatie naar MaintenanceReportPage
  const goToMaintenanceReport = (reportId) => {
    if (!reportId) {
      toast.error("No report ID is available for this maintenance report.");
      return;
    }

    navigate(`/maintenance/${reportId}`, {
      state: { machineId: machine.code },
    });
  };

  return (
    <div className="container mx-auto py-6">
      <Toaster />

      <Button
        variant="outline"
        className="mb-4"
        onClick={handleBack}
      >
        <ChevronLeft className="mr-2 h-4 w-4" />
        Back to Machine List
      </Button>

      <Card className="shadow-md">
        <CardHeader>
          <CardTitle>Machine Details: {machine.code}</CardTitle>
          <CardDescription>Technical information and maintenance status</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Machine Information Table */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Machine Information</h3>
              <Table>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Site</TableCell>
                    <TableCell>{machine.site}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Code</TableCell>
                    <TableCell>{machine.code}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Location</TableCell>
                    <TableCell>{machine.location}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Product Info</TableCell>
                    <TableCell>{machine.productInfo}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Status</TableCell>
                    <TableCell>{machine.status}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Production status</TableCell>
                    <TableCell>{machine.productionStatus}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Uptime</TableCell>
                    <TableCell>{machine.uptime}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            {/* Maintenance Information Table */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Maintenance Information</h3>
              <Table>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Technician</TableCell>
                    <TableCell>{machine.technician}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium" name="Days Since Last Maintenance">Days Since Last Maintenance</TableCell>
                    <TableCell>{machine.daysSinceLastMaintenance}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium" name="Next Maintenance">Next Maintenance</TableCell>
                    <TableCell className="flex items-center">
                      <span
                        className="text-blue-600 hover:text-blue-800 cursor-pointer flex items-center"
                        onClick={() => goToMaintenanceReport(machine.nextMaintenanceReportId)}
                      >
                        {machine.nextMaintenance} <Calendar className="ml-1 h-4 w-4" />
                      </span>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium" name="Last Maintenance">Last Maintenance</TableCell>
                    <TableCell className="flex items-center">
                      <span
                        className="text-blue-600 hover:text-blue-800 cursor-pointer flex items-center"
                        onClick={() => goToMaintenanceReport(machine.lastMaintenanceReportId)}
                      >
                        {machine.lastMaintenance} <Calendar className="ml-1 h-4 w-4" />
                      </span>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MachineDetailPage;