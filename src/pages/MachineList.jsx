import React, { useState, useEffect } from "react";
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
  ArrowUp,
  ArrowDown,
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
  { code: "MCH004", location: "Haarlem", status: "Running", technician: "Michael Brown", uptime: "95%", productionStatus: "Healthy" },
  { code: "MCH005", location: "Eindhoven", status: "Maintenance", technician: "Olivia Davis", uptime: "83%", productionStatus: "Moderate" },
  { code: "MCH006", location: "The Hague", status: "Stopped", technician: "William Wilson", uptime: "76%", productionStatus: "Critical" },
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

  const handleAddMachine = () => {
    if (!newMachine.code || !newMachine.location || !newMachine.technician) {
      alert("Alle velden zijn verplicht om een machine toe te voegen.");
      return;
    }
    if (machines.some((machine) => machine.code === newMachine.code)) {
      alert("Machinecode moet uniek zijn.");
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
      `Weet u zeker dat u ${selectedMachines.length} geselecteerde machines wilt verwijderen?`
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

  // Bij deze functie worden de pijlen dynamisch aangepast op basis van de sorteerconfiguratie.
  const renderSortArrow = (key) => {
    if (sortConfig.key === key) {
      return sortConfig.direction === "ascending" ? (
        <ArrowUp className="inline ml-1 h-3 w-3" />
      ) : (
        <ArrowDown className="inline ml-1 h-3 w-3" />
      );
    }
    // Indien de kolom niet actief gesorteerd wordt, tonen we een grijze neerwaartse pijl.
    return <ArrowDown className="inline ml-1 h-3 w-3 text-gray-400" />;
  };

  return (
    <div className="p-4 font-lato text-gray-900 bg-white overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <Input
          placeholder="Zoek machine..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="w-3/12"
        />
        <div className="flex items-center gap-4">
          {selectedMachines.length > 0 && (
            <Button
              onClick={handleDeleteSelected}
              className="bg-red-500 text-white hover:opacity-90"
            >
              Verwijder Geselecteerde ({selectedMachines.length})
            </Button>
          )}
          <Button
            onClick={() => setShowAddModal(true)}
            className="bg-green-500 text-white"
          >
            Machine Toevoegen
          </Button>
        </div>
      </div>

      <Table className="border bg-white">
        <TableHeader>
          <TableRow>
            <TableHead>
              <Checkbox
                checked={
                  selectedMachines.length === currentMachines.length &&
                  currentMachines.length > 0
                }
                onCheckedChange={(checked) => handleSelectAll(checked)}
              />
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("code")} className="flex items-center">
                Code {renderSortArrow("code")}
              </button>
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("location")} className="flex items-center">
                Locatie {renderSortArrow("location")}
              </button>
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("status")} className="flex items-center">
                Status {renderSortArrow("status")}
              </button>
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("technician")} className="flex items-center">
                Technicus {renderSortArrow("technician")}
              </button>
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("uptime")} className="flex items-center">
                Uptime {renderSortArrow("uptime")}
              </button>
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("productionStatus")} className="flex items-center">
                Productie Status {renderSortArrow("productionStatus")}
              </button>
            </TableHead>
            <TableHead>Acties</TableHead>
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
                  <Button variant="ghost" size="icon" onClick={() => toggleStatus(machine.code)}>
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
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      const confirmed = window.confirm(
                        `Weet u zeker dat u machine ${machine.code} wilt verwijderen?`
                      );
                      if (confirmed) {
                        setMachines((prevMachines) =>
                          prevMachines.filter((m) => m.code !== machine.code)
                        );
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
            Vorige
          </Button>
          <span>
            Pagina {currentPage} van {totalPages}
          </span>
          <Button onClick={nextPage} disabled={currentPage === totalPages}>
            Volgende
          </Button>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-96">
            <h2 className="text-lg font-bold mb-4">Nieuwe Machine Toevoegen</h2>
            <Input
              placeholder="Code (uniek)"
              value={newMachine.code}
              onChange={(e) => setNewMachine({ ...newMachine, code: e.target.value })}
              className="mb-4"
            />
            <Input
              placeholder="Locatie"
              value={newMachine.location}
              onChange={(e) => setNewMachine({ ...newMachine, location: e.target.value })}
              className="mb-4"
            />
            <Input
              placeholder="Technicus"
              value={newMachine.technician}
              onChange={(e) => setNewMachine({ ...newMachine, technician: e.target.value })}
              className="mb-4"
            />
            <div className="flex justify-end gap-4">
              <Button onClick={() => setShowAddModal(false)} className="bg-gray-500 text-white">
                Annuleren
              </Button>
              <Button onClick={handleAddMachine} className="bg-green-500 text-white">
                Toevoegen
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}