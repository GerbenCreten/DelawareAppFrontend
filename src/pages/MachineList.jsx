import React, { useState, useEffect } from "react";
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
];

export default function MachineList() {
  const [machines, setMachines] = useState(mockData);
  const [selectedMachines, setSelectedMachines] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [machinesPerPage, setMachinesPerPage] = useState(5);

  // Form state for adding a machine
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMachine, setNewMachine] = useState({
    code: "",
    location: "",
    technician: "",
    status: "Running",
    uptime: "100%",
    productionStatus: "Healthy",
  });

  const calculateMachinesPerPage = () => {
    const rowHeight = 60;
    const headerHeight = 160;
    const availableHeight = window.innerHeight - headerHeight;
    const rowsPerPage = Math.floor(availableHeight / rowHeight);
    setMachinesPerPage(rowsPerPage > 0 ? rowsPerPage : 1);
  };

  useEffect(() => {
    calculateMachinesPerPage();
    window.addEventListener("resize", calculateMachinesPerPage);
    return () => {
      window.removeEventListener("resize", calculateMachinesPerPage);
    };
  }, []);

  useEffect(() => {
    calculateMachinesPerPage();
  }, [machines]);

  // Add machine logic
  const handleAddMachine = () => {
    if (!newMachine.code || !newMachine.location || !newMachine.technician) {
      alert("All fields are required to add a machine.");
      return;
    }

    // Check for unique code
    if (machines.some((machine) => machine.code === newMachine.code)) {
      alert("Machine code must be unique.");
      return;
    }

    setMachines((prevMachines) => [...prevMachines, newMachine]);
    setShowAddModal(false);
    setNewMachine({
      code: "",
      location: "",
      technician: "",
      status: "Running",
      uptime: "100%",
      productionStatus: "Healthy",
    });
  };

  const handleDeleteSelected = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${selectedMachines.length} selected machines?`
    );
    if (confirmed) {
      setMachines((prevMachines) =>
        prevMachines.filter((machine) => !selectedMachines.includes(machine.code))
      );
      setSelectedMachines([]);
    }
  };

  const handleSelectAll = (checked) => {
    setSelectedMachines(checked ? machines.map((machine) => machine.code) : []);
  };

  const handleSelectRow = (code, checked) => {
    setSelectedMachines((prev) =>
      checked ? [...prev, code] : prev.filter((selectedCode) => selectedCode !== code)
    );
  };

  const toggleStatus = (code) => {
    setMachines((prevMachines) =>
      prevMachines.map((machine) =>
        machine.code === code
          ? { ...machine, status: machine.status === "Running" ? "Stopped" : "Running" }
          : machine
      )
    );
  };

  const filteredMachines = machines.filter((machine) =>
    Object.values(machine).some((value) =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const indexOfLastMachine = currentPage * machinesPerPage;
  const indexOfFirstMachine = indexOfLastMachine - machinesPerPage;
  const currentMachines = filteredMachines.slice(indexOfFirstMachine, indexOfLastMachine);
  const totalPages = Math.ceil(filteredMachines.length / machinesPerPage);

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prevPage) => prevPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prevPage) => prevPage - 1);
    }
  };

  return (
    <div className="p-4 font-lato text-gray-900 bg-white overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <Input
          placeholder="Search machine..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-3/12"
        />
        <div className="flex items-center gap-4">
          {selectedMachines.length > 0 && (
            <Button
              onClick={handleDeleteSelected}
              className="bg-red-500 text-white hover:opacity-90"
            >
              Remove Selected ({selectedMachines.length})
            </Button>
          )}
          <Button onClick={() => setShowAddModal(true)} className="bg-green-500 text-white">
            Add Machine
          </Button>
        </div>
      </div>

      <Table className="border bg-white">
        <TableHeader>
          <TableRow>
            <TableHead>
              <Checkbox
                checked={
                  selectedMachines.length === currentMachines.length && currentMachines.length > 0
                }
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
          </TableRow>
        </TableHeader>
        <TableBody>
          {currentMachines.map((machine) => (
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
                  className={`${machine.status === "Running" ? "text-green-500" : "text-red-500"
                    } font-semibold`}
                >
                  {machine.status}
                </span>
              </TableCell>
              <TableCell>{machine.technician}</TableCell>
              <TableCell>{machine.uptime}</TableCell>
              <TableCell><span
                className={`
                  font-semibold 
                  ${machine.productionStatus === "Healthy" ? "text-green-500" : ""}
                  ${machine.productionStatus === "Failing" ? "text-red-500" : ""}
                  ${machine.productionStatus === "Maintenance Needed" ? "text-orange-500" : ""}
                `}
              >
                {machine.productionStatus}
              </span>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" onClick={() => toggleStatus(machine.code)}>
                    {machine.status === "Running" ? <Pause /> : <Play />}
                  </Button>

                  {/* 3-Punten Menu */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4 text-gray-600" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem className="p-0">
                        <Button
                          onClick={() => (window.location.href = `/machine/${machine.code}`)}
                          className="w-full justify-start"
                          variant="ghost"
                          size="sm"
                        >
                          Details
                        </Button>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  {/* Verwijderknop */}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      const confirmed = window.confirm(`Are you sure you want to delete machine ${machine.code}?`);
                      if (confirmed) {
                        setMachines((prevMachines) => prevMachines.filter((m) => m.code !== machine.code));
                      }
                    }}
                  >
                    <Trash className="h-4 w-4 text-red-500" />
                  </Button>

                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-4">
          <Button onClick={prevPage} disabled={currentPage === 1}>
            Previous
          </Button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <Button onClick={nextPage} disabled={currentPage === totalPages}>
            Next
          </Button>
        </div>
      )}

      {/* Add Machine Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-96">
            <h2 className="text-lg font-bold mb-4">Add New Machine</h2>
            <Input
              placeholder="Code (unique)"
              value={newMachine.code}
              onChange={(e) => setNewMachine({ ...newMachine, code: e.target.value })}
              className="mb-4"
            />
            <Input
              placeholder="Location"
              value={newMachine.location}
              onChange={(e) => setNewMachine({ ...newMachine, location: e.target.value })}
              className="mb-4"
            />
            <Input
              placeholder="Technician"
              value={newMachine.technician}
              onChange={(e) => setNewMachine({ ...newMachine, technician: e.target.value })}
              className="mb-4"
            />
            <div className="flex justify-end gap-4">
              <Button onClick={() => setShowAddModal(false)} className="bg-gray-500 text-white">
                Cancel
              </Button>
              <Button onClick={handleAddMachine} className="bg-green-500 text-white">
                Add
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}