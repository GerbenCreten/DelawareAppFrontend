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
    <div className="container mx-auto py-6 text-center">
      <Toaster />
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="text-2xl">Machine Details: {machine.code}</CardTitle>
          <CardDescription className="text-lg">Technical information and maintenance status</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Machine Information Table */}
            <div>
              <h3 className="text-xl font-semibold mb-4 pb-2 border-b-2 border-gray-200 text-center">Machine Information</h3>
              <Table>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium text-lg">Site</TableCell>
                    <TableCell className="text-lg" data-cy="siteName">{machine.siteName}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-lg">Code</TableCell>
                    <TableCell className="text-lg" data-cy="machineCode">{machine.code}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-lg">Location</TableCell>
                    <TableCell className="text-lg" data-cy="location">{`${machine.location.building} ${machine.location.floor}-${machine.location.room} (${machine.location.spot})`}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-lg">Product Info</TableCell>
                    <TableCell className="text-lg" data-cy="productionInfo">{machine.productionInfo}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-lg">Status</TableCell>
                    <TableCell className="text-lg" data-cy="status">{machine.status}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-lg">Production status</TableCell>
                    <TableCell className="text-lg" data-cy="productionStatus">{machine.productionStatus}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-lg">Uptime</TableCell>
                    <TableCell className="text-lg" data-cy="uptime">{machine.uptime}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            {/* Maintenance Information Table */}
            <div>
              <h3 className="text-xl font-semibold mb-4 pb-2 border-b-2 border-gray-200 text-center">Maintenance Information</h3>
              <Table>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium text-lg">Technician</TableCell>
                    <TableCell className="text-lg">{`${machine.technician.firstname} ${machine.technician.lastname}`}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-lg" name="Days Since Last Maintenance">Days Since Last Maintenance</TableCell>
                    <TableCell className="text-lg" data-cy="daysSinceLastMaintenance">{machine.daysSinceLastMaintenance ?? 'N/A'} days</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-lg" name="Next Maintenance">Next Maintenance</TableCell>
                    <TableCell className="flex items-center text-lg" data-cy="nextMaintenance">
                      <span
                        className="text-blue-600 hover:text-blue-800 cursor-pointer flex items-center"
                        onClick={() => goToMaintenanceReport(machine.nextMaintenanceReportId)}
                      >
                        {machine.nextMaintenance}<Calendar className="ml-1 h-5 w-5" />
                      </span>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-lg" name="Last Maintenance">Last Maintenance</TableCell>
                    <TableCell className="flex items-center text-lg" data-cy="lastMaintenance">
                      <span
                        className="text-blue-600 hover:text-blue-800 cursor-pointer flex items-center"
                        onClick={() => goToMaintenanceReport(machine.lastMaintenanceReportId)}
                      >
                        {machine.lastMaintenance}<Calendar className="ml-1 h-5 w-5" />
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