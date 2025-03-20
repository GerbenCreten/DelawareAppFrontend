import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import useSWR from "swr";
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
import { fetchMachineById } from "../api/machines";

const MachineDetailPage = () => {
  const navigate = useNavigate();
  const { machineId } = useParams(); // Add this to get the ID from URL params

  // Update the data fetching to use fetchMachineById
  const { data: machine = {}, isLoading, error } = useSWR(
    machineId ? `machines/${machineId}` : null,
    () => fetchMachineById(machineId)
  );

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

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading machine details</div>;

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
                    <TableCell data-cy="siteName">{machine.siteName}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Code</TableCell>
                    <TableCell data-cy="machineCode">{machine.code}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Location</TableCell>
                    <TableCell data-cy="location">{`${machine.location.building} ${machine.location.floor}-${machine.location.room} (${machine.location.spot})`}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Product Info</TableCell>
                    <TableCell data-cy="productionInfo">{machine.productionInfo}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Status</TableCell>
                    <TableCell data-cy="status">{machine.status}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Production status</TableCell>
                    <TableCell data-cy="productionStatus">{machine.productionStatus}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Uptime</TableCell>
                    <TableCell data-cy="uptime">{machine.uptime}</TableCell>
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
                    <TableCell>{`${machine.technician.firstname} ${machine.technician.lastname}`}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium" name="Days Since Last Maintenance">Days Since Last Maintenance</TableCell>
                    <TableCell data-cy="daysSinceLastMaintenance">{machine.daysSinceLastMaintenance ?? 'N/A'} days</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium" name="Next Maintenance">Next Maintenance</TableCell>
                    <TableCell className="flex items-center" data-cy="nextMaintenance">
                      <span
                        className="text-blue-600 hover:text-blue-800 cursor-pointer flex items-center"
                        onClick={() => goToMaintenanceReport(machine.nextMaintenanceReportId)}
                      >
                        {machine.nextMaintenance}<Calendar className="ml-1 h-4 w-4" />
                      </span>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium" name="Last Maintenance">Last Maintenance</TableCell>
                    <TableCell className="flex items-center" data-cy="lastMaintenance">
                      <span
                        className="text-blue-600 hover:text-blue-800 cursor-pointer flex items-center"
                        onClick={() => goToMaintenanceReport(machine.lastMaintenanceReportId)}
                      >
                        {machine.lastMaintenance}<Calendar className="ml-1 h-4 w-4" />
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