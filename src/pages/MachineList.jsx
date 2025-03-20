import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
import { Pause, Play, Trash, MoreVertical, ArrowUpDown } from "lucide-react";
import { useGlobal } from "../contexts/Site.context";
import { useAuth } from "../contexts/Auth.context";
import {
  fetchMachines,
  createMachine as apiCreateMachine,
  updateMachineStatus,
  updateMachine,
  deleteMachine as apiDeleteMachine,
  fetchLocations,
} from "../api/machines";
import { fetchTechnicians } from "../api/users";

export default function MachineList() {
  const navigate = useNavigate();
  const { site } = useGlobal();
  const { user } = useAuth();
  const isResponsible = user?.role === "Responsible";

  // Redirect if no site is selected
  useEffect(() => {
    if (!site || !site.id) {
      toast.error("No site selected. Please select a site first.");
      navigate("/selectsite");
    }
  }, [site, navigate]);

  // Main state for machines, search, sort & pagination
  const [machines, setMachines] = useState([]);
  const [selectedMachines, setSelectedMachines] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [machinesPerPage, setMachinesPerPage] = useState(5);
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });

  // Modal state – for adding and editing machines
  // Notice newMachine does not need uptime, as it is computed later by backend.
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMachine, setNewMachine] = useState({
    code: "",
    locationId: "",
    technicianId: "",
    status: "Running",
    productionStatus: "Healthy",
    productionInfo: "",
  });
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingMachine, setEditingMachine] = useState(null);

  // Dropdown data for locations and technicians
  const [locations, setLocations] = useState([]);
  const [technicians, setTechnicians] = useState([]);

  // Load machines and dropdown data when site changes
  useEffect(() => {
    if (site && site.id) {
      loadMachines();
      loadDropdownData();
    }
  }, [site]);

  const loadMachines = async () => {
    try {
      const data = await fetchMachines(site.id);
      const machineArray = Array.isArray(data)
        ? data
        : data.items
        ? data.items
        : [];
      setMachines(machineArray);
    } catch (error) {
      console.error("Error fetching machines:", error);
      toast.error("Failed to load machines.");
    }
  };

  const loadDropdownData = async () => {
    try {
      const locs = await fetchLocations(site.id);
      setLocations(locs);
      const techs = await fetchTechnicians();
      setTechnicians(techs);
    } catch (err) {
      console.error("Error loading dropdown data:", err);
      toast.error("Failed to load dropdown options.");
    }
  };

  // Calculate machines per page based on available height
  useEffect(() => {
    const calculateMachinesPerPage = () => {
      const rowHeight = 60;
      const headerHeight = 160;
      const availableHeight = window.innerHeight - headerHeight;
      const rowsPerPage = Math.floor(availableHeight / rowHeight);
      setMachinesPerPage(rowsPerPage > 0 ? rowsPerPage : 1);
    };
    calculateMachinesPerPage();
    window.addEventListener("resize", calculateMachinesPerPage);
    return () => window.removeEventListener("resize", calculateMachinesPerPage);
  }, []);

  useEffect(() => {
    const rowHeight = 60;
    const headerHeight = 160;
    const availableHeight = window.innerHeight - headerHeight;
    const rowsPerPage = Math.floor(availableHeight / rowHeight);
    setMachinesPerPage(rowsPerPage > 0 ? rowsPerPage : 1);
  }, [machines]);

  const handleSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const filteredMachines = machines.filter((machine) =>
    Object.values(machine).some(
      (value) =>
        value &&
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
        } else if (typeof aValue === "string" && typeof bValue === "string") {
          aValue = aValue.toLowerCase();
          bValue = bValue.toLowerCase();
        }
        if (aValue < bValue) return sortConfig.direction === "ascending" ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === "ascending" ? 1 : -1;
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
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  // Add machine handler – using dropdown values (productionInfo now included)
  const handleAddMachine = async () => {
    if (!newMachine.code || !newMachine.locationId || !newMachine.technicianId) {
      toast.error("All fields are required to add a machine.");
      return;
    }
    try {
      // Build payload explicitly (do not include uptime)
      const payload = {
        code: newMachine.code,
        siteId: site.id,
        status: newMachine.status,
        productionStatus: newMachine.productionStatus,
        productionInfo: newMachine.productionInfo,
        locationId: Number(newMachine.locationId),
        technicianId: Number(newMachine.technicianId),
      };
      const createdMachine = await apiCreateMachine(payload);
      setMachines((prev) => [...prev, createdMachine]);
      toast.success(`Machine "${newMachine.code}" added successfully.`);
      setShowAddModal(false);
      setNewMachine({
        code: "",
        locationId: "",
        technicianId: "",
        status: "Running",
        productionStatus: "Healthy",
        productionInfo: "",
      });
    } catch (error) {
      console.error("Error adding machine:", error);
      toast.error("Failed to add machine.");
    }
  };

  // Delete selected machines handler
  const handleDeleteSelected = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${selectedMachines.length} selected machines?`
    );
    if (confirmed) {
      try {
        for (const machineId of selectedMachines) {
          await apiDeleteMachine(machineId);
        }
        setMachines((prev) =>
          prev.filter((machine) => !selectedMachines.includes(machine.id))
        );
        setSelectedMachines([]);
        toast.success(`Successfully deleted ${selectedMachines.length} machines`);
      } catch (error) {
        console.error("Error deleting machines:", error);
        toast.error("Failed to delete some machines.");
      }
    }
  };

  const handleSelectAll = (checked) => {
    if (!isResponsible) return;
    setSelectedMachines(checked ? currentMachines.map((machine) => machine.id) : []);
  };

  const handleSelectRow = (id, checked) => {
    if (!isResponsible) return;
    setSelectedMachines((prev) =>
      checked ? [...prev, id] : prev.filter((selectedId) => selectedId !== id)
    );
  };

  // Toggle machine status handler
  const toggleStatus = async (id) => {
    const machine = machines.find((m) => m.id === id);
    if (!machine) return;
    const newStatus = machine.status === "Running" ? "Stopped" : "Running";
    try {
      const updatedMachine = await updateMachineStatus(id, newStatus);
      setMachines((prev) =>
        prev.map((m) => (m.id === id ? updatedMachine : m))
      );
      if (newStatus === "Running") {
        toast.success(`Machine "${machine.code}" is now running`);
      } else {
        toast.warning(`Machine "${machine.code}" has been stopped`);
      }
    } catch (error) {
      console.error("Error updating machine status:", error);
      toast.error("Failed to update machine status");
    }
  };

  // Open edit modal with pre-filled dropdown values
  const openEditModal = (machine) => {
    setEditingMachine({
      ...machine,
      locationId: machine.location?.id || "",
      technicianId: machine.technician?.id || "",
    });
    setShowEditModal(true);
  };

  // Save changes from edit modal – construct payload with allowed keys only (exclude uptime)
  const handleEditMachine = async () => {
    if (!editingMachine.code || !editingMachine.locationId || !editingMachine.technicianId) {
      toast.error("All fields are required to edit a machine.");
      return;
    }
    try {
      const payload = {
        code: editingMachine.code,
        status: editingMachine.status,
        productionStatus: editingMachine.productionStatus,
        productionInfo: editingMachine.productionInfo,
        locationId: Number(editingMachine.locationId),
        technicianId: Number(editingMachine.technicianId),
      };
      const updatedMachine = await updateMachine(editingMachine.id, payload);
      setMachines((prev) =>
        prev.map((machine) =>
          machine.id === editingMachine.id ? updatedMachine : machine
        )
      );
      setShowEditModal(false);
      setEditingMachine(null);
      toast.success(`Machine "${editingMachine.code}" updated successfully`);
    } catch (error) {
      console.error("Error updating machine:", error);
      toast.error("Failed to update machine.");
    }
  };

  const renderSortArrow = (key) => {
    const isActive = sortConfig.key === key;
    return (
      <ArrowUpDown className={`inline ml-1 h-3 w-3 ${isActive ? "text-black" : "text-gray-400"}`} />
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
        <h1 className="text-2xl font-bold text-left">Machine list</h1>
        <div className="flex items-center gap-4">
          {isResponsible && (
            <>
              {selectedMachines.length > 0 && (
                <Button
                  onClick={handleDeleteSelected}
                  className="bg-red-500 text-white hover:opacity-90"
                >
                  Delete Selected ({selectedMachines.length})
                </Button>
              )}
              <Button
                onClick={() => setShowAddModal(true)}
                className="bg-green-500 text-white"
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
              {isResponsible ? (
                <Checkbox
                  checked={
                    selectedMachines.length === currentMachines.length &&
                    currentMachines.length > 0
                  }
                  onCheckedChange={(checked) => handleSelectAll(checked)}
                />
              ) : (
                <span></span>
              )}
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
            {isResponsible && <TableHead>Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {currentMachines.map((machine) => (
            <TableRow key={machine.id || machine.code}>
              <TableCell>
                {isResponsible && (
                  <Checkbox
                    checked={selectedMachines.includes(machine.id)}
                    onCheckedChange={(checked) => handleSelectRow(machine.id, checked)}
                  />
                )}
              </TableCell>
              <TableCell
                onClick={() => navigate(`/machine/${machine.id}`)}
                className="cursor-pointer hover:underline"
              >
                {machine.code}
              </TableCell>
              <TableCell>{machine.location ? machine.location.place : ""}</TableCell>
              <TableCell>
                <span className={`${machine.status === "Running" ? "text-green-500" : "text-red-500"} font-semibold`}>
                  {machine.status}
                </span>
              </TableCell>
              <TableCell>
                {machine.technician
                  ? `${machine.technician.firstname} ${machine.technician.lastname}`
                  : ""}
              </TableCell>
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
              {isResponsible && (
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => toggleStatus(machine.id)}>
                      {machine.status === "Running" ? <Pause /> : <Play />}
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4 text-gray-600" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem className="p-0">
                          <Button
                            onClick={() => openEditModal(machine)}
                            className="w-full justify-start"
                            variant="ghost"
                            size="sm"
                          >
                            Edit
                          </Button>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="p-0">
                        <Button
                      variant="ghost"
                      size="icon"
                      onClick={async () => {
                        const confirmed = window.confirm(
                          `Are you sure you want to delete machine "${machine.code}"?`
                        );
                        if (confirmed) {
                          try {
                            await apiDeleteMachine(machine.id);
                            setMachines((prev) =>
                              prev.filter((m) => m.id !== machine.id)
                            );
                            toast.success(`Machine "${machine.code}" has been deleted successfully`);
                          } catch (error) {
                            console.error("Error deleting machine:", error);
                            toast.error("Failed to delete machine.");
                          }
                        }
                      }}
                    >
                      <Trash className="h-4 w-4 text-red-500" />
                    </Button>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                   
                  </div>
                </TableCell>
              )}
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
                />
              </div>
              <div>
                <label htmlFor="machineLocation" className="block text-sm font-medium text-gray-700 mb-1">
                  Location *
                </label>
                <select
                  id="machineLocation"
                  value={newMachine.locationId}
                  onChange={(e) => setNewMachine({ ...newMachine, locationId: e.target.value })}
                  className="w-full border border-gray-300 rounded px-2 py-1 focus:outline-none"
                >
                  <option value="">-- Select a Location --</option>
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.place}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="machineTechnician" className="block text-sm font-medium text-gray-700 mb-1">
                  Technician *
                </label>
                <select
                  id="machineTechnician"
                  value={newMachine.technicianId}
                  onChange={(e) => setNewMachine({ ...newMachine, technicianId: e.target.value })}
                  className="w-full border border-gray-300 rounded px-2 py-1 focus:outline-none"
                >
                  <option value="">-- Select a Technician --</option>
                  {technicians.map((tech) => (
                    <option key={tech.id} value={tech.id}>
                      {tech.firstname} {tech.lastname}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="productionInfo" className="block text-sm font-medium text-gray-700 mb-1">
                  Production Info *
                </label>
                <Input
                  id="productionInfo"
                  placeholder="Enter production info"
                  value={newMachine.productionInfo}
                  onChange={(e) => setNewMachine({ ...newMachine, productionInfo: e.target.value })}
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

      {/* Edit Machine Modal */}
      {showEditModal && editingMachine && (
        <div data-cy="edit-machine-modal" className="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-96">
            <h2 className="text-lg font-bold mb-4">Edit Machine: {editingMachine.code}</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="editLocation" className="block text-sm font-medium text-gray-700 mb-1">
                  Location *
                </label>
                <select
                  id="editLocation"
                  value={editingMachine.locationId}
                  onChange={(e) =>
                    setEditingMachine({ ...editingMachine, locationId: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded px-2 py-1 focus:outline-none"
                >
                  <option value="">-- Select a Location --</option>
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.place}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="editTechnician" className="block text-sm font-medium text-gray-700 mb-1">
                  Technician *
                </label>
                <select
                  id="editTechnician"
                  value={editingMachine.technicianId}
                  onChange={(e) =>
                    setEditingMachine({ ...editingMachine, technicianId: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded px-2 py-1 focus:outline-none"
                >
                  <option value="">-- Select a Technician --</option>
                  {technicians.map((tech) => (
                    <option key={tech.id} value={tech.id}>
                      {tech.firstname} {tech.lastname}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="editProductionInfo" className="block text-sm font-medium text-gray-700 mb-1">
                  Production Info *
                </label>
                <Input
                  id="editProductionInfo"
                  placeholder="Enter production info"
                  value={editingMachine.productionInfo}
                  onChange={(e) => setEditingMachine({ ...editingMachine, productionInfo: e.target.value })}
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
              >
                Cancel
              </Button>
              <Button onClick={handleEditMachine} className="bg-blue-500 text-white">
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
