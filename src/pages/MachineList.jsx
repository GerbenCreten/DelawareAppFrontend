import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  Pause,
  Play,
  Trash,
  MoreVertical,
  ArrowUpDown,
} from "lucide-react";

const mockData = [
  {
    code: "MCH001",
    location: "Amsterdam",
    status: "Running",
    technician: "John Doe",
    uptime: "98%",
    productionStatus: "Healthy",
  },
  {
    code: "MCH002",
    location: "Rotterdam",
    status: "Stopped",
    technician: "Jane Smith",
    uptime: "87%",
    productionStatus: "Failing",
  },
  {
    code: "MCH003",
    location: "Utrecht",
    status: "Running",
    technician: "Emily Johnson",
    uptime: "99%",
    productionStatus: "Maintenance Needed",
  },
  { code: "ACH004", location: "Haarlem", status: "Running", technician: "Michael Brown", uptime: "95%", productionStatus: "Healthy" },
  { code: "DCH005", location: "Eindhoven", status: "Maintenance", technician: "Olivia Davis", uptime: "83%", productionStatus: "Moderate" },
  { code: "DCH006", location: "The Hague", status: "Stopped", technician: "William Wilson", uptime: "76%", productionStatus: "Critical" },
  { code: "MCH007", location: "Leiden", status: "Running", technician: "Ava Moore", uptime: "92%", productionStatus: "Healthy" },
  { code: "MCH008", location: "Delft", status: "Maintenance", technician: "James Taylor", uptime: "80%", productionStatus: "Moderate" },
  { code: "MCH009", location: "Tilburg", status: "Running", technician: "Sophia Anderson", uptime: "97%", productionStatus: "Healthy" },
  { code: "MCH010", location: "Breda", status: "Stopped", technician: "Benjamin Thomas", uptime: "70%", productionStatus: "Failing" },
  { code: "MCH011", location: "Alkmaar", status: "Running", technician: "Mia Jackson", uptime: "96%", productionStatus: "Healthy" },
  { code: "MCH012", location: "Arnhem", status: "Maintenance", technician: "Lucas White", uptime: "84%", productionStatus: "Moderate" },
  { code: "MCH013", location: "Maastricht", status: "Running", technician: "Charlotte Harris", uptime: "93%", productionStatus: "Healthy" },
  { code: "MCH014", location: "Zwolle", status: "Stopped", technician: "Henry Clark", uptime: "68%", productionStatus: "Critical" },
  { code: "MCH015", location: "Groningen", status: "Running", technician: "Ella Lewis", uptime: "94%", productionStatus: "Healthy" }

];

export default function MachineList() {
  const [machines, setMachines] = useState(mockData);
  const [selectedMachines, setSelectedMachines] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [machinesPerPage, setMachinesPerPage] = useState(5);
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingSite, setEditingSite] = useState(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newMachine, setNewMachine] = useState({
    code: "",
    location: "",
    technician: "",
    status: "Running",
    uptime: "100%",
    productionStatus: "Healthy",
  });

  // Add state for edit modal
  const [editingMachine, setEditingMachine] = useState(null);

  // Add isManager state at the top with other state declarations
  const [isManager] = useState(true); // Set this based on your auth logic // TODO:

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

  const handleSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const filteredMachines = machines.filter((machine) =>
    Object.values(machine).some((value) =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const sortedMachines = React.useMemo(() => {
    let sortableMachines = [...filteredMachines];
    if (sortConfig.key) {
      sortableMachines.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];

        if (sortConfig.key === "uptime") {
          aValue = parseFloat(aValue.replace("%", ""));
          bValue = parseFloat(bValue.replace("%", ""));
        } else {
          aValue = aValue.toString().toLowerCase();
          bValue = bValue.toString().toLowerCase();
        }

        if (aValue < bValue) {
          return sortConfig.direction === "ascending" ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === "ascending" ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableMachines;
  }, [filteredMachines, sortConfig]);

  const indexOfLastMachine = currentPage * machinesPerPage;
  const indexOfFirstMachine = indexOfLastMachine - machinesPerPage;
  const currentMachines = sortedMachines.slice(indexOfFirstMachine, indexOfLastMachine);
  const totalPages = Math.ceil(sortedMachines.length / machinesPerPage);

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

  // Update handleAddMachine function
  const handleAddMachine = () => {
    if (!newMachine.code || !newMachine.location || !newMachine.technician) {
      toast.error("All fields are required to add a machine.");
      return;
    }
    if (machines.some((machine) => machine.code === newMachine.code)) {
      toast.error("Machine code must be unique.");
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
    toast.success(`Machine ${newMachine.code} has been added successfully`);
  };

  // Update handleDeleteSelected function
  const handleDeleteSelected = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${selectedMachines.length} selected machines?`
    );
    if (confirmed) {
      setMachines((prevMachines) =>
        prevMachines.filter((machine) => !selectedMachines.includes(machine.code))
      );
      setSelectedMachines([]);
      toast.success(`Successfully deleted ${selectedMachines.length} machines`);
    }
  };

  const handleSelectAll = (checked) => {
    if (!isManager) return;
    setSelectedMachines(checked ? currentMachines.map((machine) => machine.code) : []);
  };

  const handleSelectRow = (code, checked) => {
    if (!isManager) return;
    setSelectedMachines((prev) =>
      checked
        ? [...new Set([...prev, code])]
        : prev.filter((selectedCode) => selectedCode !== code)
    );
  };

  const toggleStatus = (code) => {
    const machine = machines.find(m => m.code === code);
    if (!machine) return;

    const newStatus = machine.status === "Running" ? "Stopped" : "Running";

    // Show toast based on new status
    if (newStatus === "Running") {
      toast.success(`Machine ${code} is now running`);
    } else {
      toast.warning(`Machine ${code} has been stopped`);
    }

    // Update machine status
    setMachines(prevMachines =>
      prevMachines.map(machine =>
        machine.code === code ? { ...machine, status: newStatus } : machine
      )
    );
  };

  // Update handleEditMachine function
  const handleEditMachine = () => {
    if (!editingMachine.code || !editingMachine.location || !editingMachine.technician) {
      toast.error("All fields are required to edit a machine.");
      return;
    }

    setMachines((prevMachines) =>
      prevMachines.map((machine) =>
        machine.code === editingMachine.code ? editingMachine : machine
      )
    );
    setShowEditModal(false);
    setEditingMachine(null);
    toast.success(`Machine ${editingMachine.code} has been updated successfully`);
  };

  // This function renders the sort arrow icon
  const renderSortArrow = (key) => {
    const isActive = sortConfig.key === key;
    return (
      <ArrowUpDown
        className={`inline ml-1 h-3 w-3 ${isActive ? 'text-black' : 'text-gray-400'}`}
      />
    );
  };

  return (
    <div className="p-4 font-lato text-gray-900 bg-white overflow-hidden">

      <div className="flex items-center justify-between mb-4">
        <Input
          placeholder="Search machine..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="w-3/12"
        />
        <div className="flex items-center gap-4">
          {isManager && (
            <>
              {selectedMachines.length > 0 && (
                <Button
                  onClick={handleDeleteSelected}
                  className="bg-red-500 text-white hover:opacity-90"
                  data-cy="delete-selected-button"
                >
                  Delete Selected ({selectedMachines.length})
                </Button>
              )}
              <Button
                onClick={() => setShowAddModal(true)}
                className="bg-green-500 text-white"
                data-cy="add-machine-button"
              >
                Add Machine
              </Button>
            </>
          )}
        </div>
      </div>

      <Table className="border bg-white">
        <TableHeader>
          <TableRow>
            <TableHead>
              {isManager && (
                <Checkbox
                  checked={
                    selectedMachines.length === currentMachines.length &&
                    currentMachines.length > 0
                  }
                  onCheckedChange={(checked) => handleSelectAll(checked)}
                />
              )}
              {!isManager && <span></span>}
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("code")} className="flex items-center">
                Code {renderSortArrow("code")}
              </button>
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("location")} className="flex items-center">
                Location {renderSortArrow("location")}
              </button>
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("status")} className="flex items-center">
                Status {renderSortArrow("status")}
              </button>
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("technician")} className="flex items-center">
                Technician {renderSortArrow("technician")}
              </button>
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("uptime")} className="flex items-center">
                Uptime {renderSortArrow("uptime")}
              </button>
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("productionStatus")} className="flex items-center">
                Production Status {renderSortArrow("productionStatus")}
              </button>
            </TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {currentMachines.map((machine) => (
            <TableRow key={machine.code}>
              <TableCell>
                {isManager && (
                  <Checkbox
                    checked={selectedMachines.includes(machine.code)}
                    onCheckedChange={(checked) => handleSelectRow(machine.code, checked)}
                  />
                )}
              </TableCell>
              <TableCell>{machine.code}</TableCell>
              <TableCell>{machine.location}</TableCell>
              <TableCell>
                <span className={`${machine.status === "Running" ? "text-green-500" : "text-red-500"} font-semibold`}>
                  {machine.status}
                </span>
              </TableCell>
              <TableCell>{machine.technician}</TableCell>
              <TableCell>{machine.uptime}</TableCell>
              <TableCell>
                <span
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
                  {isManager && (
                    <Button variant="ghost" size="icon" onClick={() => toggleStatus(machine.code)}>
                      {machine.status === "Running" ? <Pause /> : <Play />}
                    </Button>
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4 text-gray-600" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      {isManager && (
                        <DropdownMenuItem className="p-0">
                          <Button
                            data-cy="edit-machine-button"
                            onClick={() => {
                              setEditingMachine(machine);
                              setShowEditModal(true);
                            }}
                            className="w-full justify-start"
                            variant="ghost"
                            size="sm"
                          >
                            Edit
                          </Button>
                        </DropdownMenuItem>
                      )}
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
                  {isManager && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        const confirmed = window.confirm(`Are you sure you want to delete machine ${machine.code}?`);
                        if (confirmed) {
                          setMachines((prevMachines) =>
                            prevMachines.filter((m) => m.code !== machine.code)
                          );
                          toast.success(`Machine ${machine.code} has been deleted successfully`);
                        }
                      }}
                    >
                      <Trash className="h-4 w-4 text-red-500" />
                    </Button>
                  )}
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

      {showAddModal && (
        <div className="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-96">
            <h2 className="text-lg font-bold mb-4">Add New Machine</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="machineCode" className="block text-sm font-medium text-gray-700 mb-1">
                  Machine Code *
                </label>
                <Input
                  id="machineCode"
                  placeholder="Code (unique)"
                  value={newMachine.code}
                  onChange={(e) => setNewMachine({ ...newMachine, code: e.target.value })}
                  data-cy="add-machine-code-input"
                />
              </div>
              <div>
                <label htmlFor="machineLocation" className="block text-sm font-medium text-gray-700 mb-1">
                  Location *
                </label>
                <Input
                  id="machineLocation"
                  placeholder="Location"
                  value={newMachine.location}
                  onChange={(e) => setNewMachine({ ...newMachine, location: e.target.value })}
                  data-cy="add-machine-location-input"
                />
              </div>
              <div>
                <label htmlFor="machineTechnician" className="block text-sm font-medium text-gray-700 mb-1">
                  Technician *
                </label>
                <Input
                  id="machineTechnician"
                  placeholder="Technician"
                  value={newMachine.technician}
                  onChange={(e) => setNewMachine({ ...newMachine, technician: e.target.value })}
                  data-cy="add-machine-technician-input"
                />
              </div>
              <p className="text-sm text-gray-500 italic">* Required fields</p>
              <p className="text-sm text-gray-500">
                Default values: Status: Running, Uptime: 100%, Production Status: Healthy
              </p>
            </div>
            <div className="flex justify-end gap-4 mt-6">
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

      {showEditModal && editingMachine && (
        <div data-cy="edit-machine-modal" className="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-96">
            <h2 className="text-lg font-bold mb-4">Edit Machine: {editingMachine.code}</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="editLocation" className="block text-sm font-medium text-gray-700 mb-1">
                  Location *
                </label>
                <Input
                  id="editLocation"
                  placeholder="Enter machine location"
                  value={editingMachine.location}
                  onChange={(e) => setEditingMachine({ ...editingMachine, location: e.target.value })}
                  data-cy="edit-machine-location-input"
                />
              </div>
              <div>
                <label htmlFor="editTechnician" className="block text-sm font-medium text-gray-700 mb-1">
                  Technician *
                </label>
                <Input
                  id="editTechnician"
                  placeholder="Enter technician name"
                  value={editingMachine.technician}
                  onChange={(e) => setEditingMachine({ ...editingMachine, technician: e.target.value })}
                  data-cy="edit-machine-technician-input"
                />
              </div>
              <p className="text-sm text-gray-500 italic">* Required fields</p>
            </div>
            <div className="flex justify-end gap-4 mt-6">
              <Button
                onClick={() => {
                  setShowEditModal(false);
                  setEditingMachine(null);
                }}
                className="bg-gray-500 text-white"
                data-cy="cancel-edit-machine"
              >
                Cancel
              </Button>
              <Button
                onClick={handleEditMachine}
                className="bg-blue-500 text-white"
                data-cy="save-machine-changes"
              >
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}