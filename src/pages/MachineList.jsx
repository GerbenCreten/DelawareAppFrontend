import React, { useState } from "react";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Pause, Play, Trash, MoreVertical } from "lucide-react";

const mockData = [
  { code: "MCH001", location: "Amsterdam", status: "Running", technician: "John Doe", uptime: "98%", productionStatus: "Healthy" },
  { code: "MCH002", location: "Rotterdam", status: "Stopped", technician: "Jane Smith", uptime: "87%", productionStatus: "Failing" },
  { code: "MCH003", location: "Utrecht", status: "Running", technician: "Emily Johnson", uptime: "99%", productionStatus: "Maintenance Needed" },
  { code: "MCH001", location: "Amsterdam", status: "Running", technician: "John Doe", uptime: "98%", productionStatus: "Healthy" },
  { code: "MCH002", location: "Rotterdam", status: "Stopped", technician: "Jane Smith", uptime: "87%", productionStatus: "Failing" },
  { code: "MCH003", location: "Utrecht", status: "Running", technician: "Emily Johnson", uptime: "99%", productionStatus: "Maintenance Needed" },
  { code: "MCH001", location: "Amsterdam", status: "Running", technician: "John Doe", uptime: "98%", productionStatus: "Healthy" },
  { code: "MCH002", location: "Rotterdam", status: "Stopped", technician: "Jane Smith", uptime: "87%", productionStatus: "Failing" },
  { code: "MCH003", location: "Utrecht", status: "Running", technician: "Emily Johnson", uptime: "99%", productionStatus: "Maintenance Needed" },
  { code: "MCH001", location: "Amsterdam", status: "Running", technician: "John Doe", uptime: "98%", productionStatus: "Healthy" },
  { code: "MCH002", location: "Rotterdam", status: "Stopped", technician: "Jane Smith", uptime: "87%", productionStatus: "Failing" },
  { code: "MCH003", location: "Utrecht", status: "Running", technician: "Emily Johnson", uptime: "99%", productionStatus: "Maintenance Needed" },
  { code: "MCH001", location: "Amsterdam", status: "Running", technician: "John Doe", uptime: "98%", productionStatus: "Healthy" },
  { code: "MCH002", location: "Rotterdam", status: "Stopped", technician: "Jane Smith", uptime: "87%", productionStatus: "Failing" },
  { code: "MCH003", location: "Utrecht", status: "Running", technician: "Emily Johnson", uptime: "99%", productionStatus: "Maintenance Needed" },
  { code: "MCH001", location: "Amsterdam", status: "Running", technician: "John Doe", uptime: "98%", productionStatus: "Healthy" },
  { code: "MCH002", location: "Rotterdam", status: "Stopped", technician: "Jane Smith", uptime: "87%", productionStatus: "Failing" },
  { code: "MCH003", location: "Utrecht", status: "Running", technician: "Emily Johnson", uptime: "99%", productionStatus: "Maintenance Needed" },
  { code: "MCH001", location: "Amsterdam", status: "Running", technician: "John Doe", uptime: "98%", productionStatus: "Healthy" },
  { code: "MCH002", location: "Rotterdam", status: "Stopped", technician: "Jane Smith", uptime: "87%", productionStatus: "Failing" },
  { code: "MCH003", location: "Utrecht", status: "Running", technician: "Emily Johnson", uptime: "99%", productionStatus: "Maintenance Needed" },
  { code: "MCH001", location: "Amsterdam", status: "Running", technician: "John Doe", uptime: "98%", productionStatus: "Healthy" },
  { code: "MCH002", location: "Rotterdam", status: "Stopped", technician: "Jane Smith", uptime: "87%", productionStatus: "Failing" },
  { code: "MCH003", location: "Utrecht", status: "Running", technician: "Emily Johnson", uptime: "99%", productionStatus: "Maintenance Needed" },
  { code: "MCH001", location: "Amsterdam", status: "Running", technician: "John Doe", uptime: "98%", productionStatus: "Healthy" },
  { code: "MCH002", location: "Rotterdam", status: "Stopped", technician: "Jane Smith", uptime: "87%", productionStatus: "Failing" },
  { code: "MCH003", location: "Utrecht", status: "Running", technician: "Emily Johnson", uptime: "99%", productionStatus: "Maintenance Needed" },
];

export default function MachineList() {
  const [machines, setMachines] = useState(mockData);
  const [selectedMachines, setSelectedMachines] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  /** Bevestiging voor het verwijderen van geselecteerde machines */
  const handleDeleteSelected = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete the selected machines?"
    );
    if (confirmed) {
      setMachines((prev) =>
        prev.filter((machine) => !selectedMachines.includes(machine.code))
      );
      setSelectedMachines([]); // Deselecteer alle machines na verwijderen
    }
  };

  /** Select/Deselect all rows */
  const handleSelectAll = (checked) => {
    setSelectedMachines(checked ? machines.map((machine) => machine.code) : []);
  };

  /** Select/Deselect individual row */
  const handleSelectRow = (code, checked) => {
    setSelectedMachines((prev) =>
      checked
        ? [...prev, code]
        : prev.filter((selectedCode) => selectedCode !== code)
    );
  };

  /** Toggle production status (simuleer wisselen tussen productie) */
  const toggleProductionStatus = (code) => {
    setMachines((prevMachines) =>
      prevMachines.map((machine) =>
        machine.code === code
          ? {
            ...machine,
            productionStatus:
              machine.productionStatus === "Healthy"
                ? "Failing"
                : machine.productionStatus === "Failing"
                  ? "Maintenance Needed"
                  : "Healthy",
          }
          : machine
      )
    );
  };

  /** Confirm and delete row */
  const handleDeleteRow = (code) => {
    const confirmed = window.confirm("Are you sure you want to delete this machine?");
    if (confirmed) {
      setMachines((prev) => prev.filter((machine) => machine.code !== code));
    }
  };

  /** Filter rows by search term */
  const filteredMachines = machines.filter((machine) =>
    Object.values(machine).some((value) =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  /** Functie voor dynamische statuscolor gebaseerd op de productie status */
  const getProductionStatusColor = (status) => {
    switch (status) {
      case "Healthy":
        return "text-green-500 font-semibold";
      case "Failing":
        return "text-red-500 font-semibold";
      case "Maintenance Needed":
        return "text-orange-500 font-semibold";
      default:
        return "text-gray-500 font-semibold";
    }
  };

  return (
    <div className="p-4 font-lato text-gray-900 bg-white">
      <div className="flex items-center justify-between mb-4">
        <Input
          placeholder="Search machine..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-3/12"
        />
        {selectedMachines.length > 0 && (
          <Button
            className="bg-[#c42828] text-white hover:opacity-90"
            onClick={handleDeleteSelected}
          >
            Delete Selected ({selectedMachines.length})
          </Button>
        )}
      </div>

      <Table className="border bg-white">
        <TableHeader>
          <TableRow>
            <TableHead>
              <Checkbox
                checked={selectedMachines.length === machines.length && machines.length > 0}
                onCheckedChange={(checked) => handleSelectAll(checked)}
              />
            </TableHead>
            <TableHead>Code</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Technician</TableHead>
            <TableHead>Uptime</TableHead>
            <TableHead>Production Status</TableHead>
            <TableHead>Actions</TableHead>
            <TableHead>Delete</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredMachines.map((machine) => (
            <TableRow key={machine.code}>
              <TableCell>
                <Checkbox
                  checked={selectedMachines.includes(machine.code)}
                  onCheckedChange={(checked) => handleSelectRow(machine.code, checked)}
                />
              </TableCell>
              <TableCell>{machine.code}</TableCell>
              <TableCell>{machine.location}</TableCell>
              <TableCell>
                <span
                  className={
                    machine.status === "Running"
                      ? "text-green-500 font-semibold"
                      : "text-red-500 font-semibold"
                  }
                >
                  {machine.status}
                </span>
              </TableCell>
              <TableCell>{machine.technician}</TableCell>
              <TableCell>{machine.uptime}</TableCell>
              <TableCell>
                <span className={getProductionStatusColor(machine.productionStatus)}>
                  {machine.productionStatus}
                </span>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleProductionStatus(machine.code)}
                  >
                    {machine.productionStatus === "Healthy" ? (
                      <Pause className="h-4 w-4 text-[#c42828]" />
                    ) : (
                      <Play className="h-4 w-4 text-[#c42828]" />
                    )}
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4 text-gray-600" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem>
                        <a
                          href={`/machine/${machine.code}`}
                          className="w-full block text-[#c42828] hover:underline"
                        >
                          {/* Hele knop klikbaar */}
                          Details
                        </a>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableCell>
              <TableCell>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDeleteRow(machine.code)}
                >
                  <Trash className="h-4 w-4 text-[#c42828]" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}