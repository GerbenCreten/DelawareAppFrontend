import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import useSWR from "swr";
import { Toaster } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import { Calendar } from "lucide-react";
import { fetchMachineById } from "../api/machines";

const MachineDetailPage = () => {
  const navigate = useNavigate();
  const { machineId } = useParams();

  // Fetch machine details
  const { data: machine = {}, isLoading: isMachineLoading, error: machineError } = useSWR(
    machineId ? `machines/${machineId}` : null,
    () => fetchMachineById(machineId)
  );

  // Extract nextService and lastService directly from the machine data
  const { nextService, lastService, daysSinceLastMaintenance } = machine;

  // Calculate days until next maintenance
  const daysUntilNextMaintenance = nextService
    ? Math.ceil((new Date(nextService.date) - new Date()) / (1000 * 60 * 60 * 24))
    : null;

  // Handle navigation to MaintenanceReportPage
  const goToMaintenanceReport = (reportId) => {
    if (!reportId) {
      navigate(`/maintenance/new`, {
        state: {
          machineId: machine.id,
          machineCode: machine.code,
        },
      });
      return;
    }

    navigate(`/maintenance/${reportId}`, {
      state: { machineId: machine.code },
    });
  };

  if (isMachineLoading) return <div>Loading...</div>;
  if (machineError) return <div>Error loading data</div>;

  return (
    <div className="container mx-auto py-6">
      <Toaster />
      <Card className="shadow-md">
        <CardHeader className="text-center">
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
                    <TableCell
                      className={`text-lg font-semibold ${machine.status === "Running" ? "text-green-500" : "text-red-500"
                        }`}
                      data-cy="status"
                    >
                      {machine.status}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-lg">Production status</TableCell>
                    <TableCell
                      className={`text-lg font-semibold ${machine.productionStatus === "Healthy"
                        ? "text-green-500"
                        : machine.productionStatus === "Failing"
                          ? "text-red-500"
                          : machine.productionStatus === "Maintenance Needed"
                            ? "text-orange-500"
                            : ""
                        }`}
                      data-cy="productionStatus"
                    >
                      {machine.productionStatus}
                    </TableCell>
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
              <Table data-cy="maintenanceTable">
                <TableBody>
                  <TableRow data-cy="maintenanceRow">
                    <TableCell className="font-medium text-lg">Technician</TableCell>
                    <TableCell className="text-lg" data-cy="maintenanceTechnician">{`${machine.technician.firstname} ${machine.technician.lastname}`}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-lg">Days Since Last Maintenance</TableCell>
                    <TableCell className="text-lg" data-cy="daysSinceLastMaintenance">{daysSinceLastMaintenance ?? 'N/A'} days</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium text-lg">Next Maintenance</TableCell>
                    {nextService ? (
                      <TableCell className="flex items-center text-lg" data-cy="nextMaintenance">
                        <span
                          className="text-blue-600 hover:text-blue-800 cursor-pointer flex items-center"
                          onClick={() => goToMaintenanceReport(nextService.id)}
                        >
                          {new Date(nextService.date).toLocaleDateString("en-US", { timeZone: "UTC" })} <Calendar className="ml-1 h-5 w-5" />
                        </span>
                      </TableCell>
                    ) : (
                      <TableCell className="flex items-center text-lg">
                        <span
                          className="text-green-600 hover:text-green-800 cursor-pointer flex items-center"
                          onClick={() => goToMaintenanceReport(null)}
                          data-cy="newMaintenanceButton"
                        >
                          Create new report <Calendar className="ml-1 h-5 w-5" />
                        </span>
                      </TableCell>
                    )}
                  </TableRow>
                  {nextService && (
                    <TableRow>
                      <TableCell className="font-medium text-lg">Days Until Next Maintenance</TableCell>
                      <TableCell className="text-lg" data-cy="daysUntilNextMaintenance">{daysUntilNextMaintenance} days</TableCell>
                    </TableRow>
                  )}
                  <TableRow>
                    <TableCell className="font-medium text-lg">Last Maintenance</TableCell>
                    {lastService ? (
                      <TableCell className="flex items-center text-lg" data-cy="lastMaintenance">
                        <span
                          className="text-blue-600 hover:text-blue-800 cursor-pointer flex items-center"
                          onClick={() => goToMaintenanceReport(lastService.id)}
                        >
                          {new Date(lastService.date).toLocaleDateString("en-US", { timeZone: "UTC" })} <Calendar className="ml-1 h-5 w-5" />
                        </span>
                      </TableCell>
                    ) : (
                      <TableCell className="text-lg" data-cy="lastMaintenance">
                        No last maintenance available
                      </TableCell>
                    )}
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