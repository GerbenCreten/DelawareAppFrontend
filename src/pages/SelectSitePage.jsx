import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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

  { id: "fsd", namesite: "B1", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
  { id: "fds", namesite: "B2", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
  { id: "ht", namesite: "B3", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
  { id: "ef", namesite: "B4", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
  { id: "ery", namesite: "B5", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
  { id: "htf", namesite: "B6", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
  { id: "fh", namesite: "B7", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
  { id: "esfr", namesite: "B8", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
  { id: "etr", namesite: "B9", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
  { id: "et", namesite: "B10", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
  { id: "yu§è", namesite: "B11", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
  { id: "sdfgb", namesite: "B12", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
  { id: "gcv", namesite: "B13", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
  { id: "cvbez", namesite: "B14", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
  { id: "dfgygj", namesite: "B15", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
  { id: "gdfsrkh", namesite: "B16", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
  { id: "fdggh", namesite: "B17", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
];

export default function SiteList() {
  const navigate = useNavigate();
  const [sites, setSites] = useState(mockData);
  const [selectedSites, setSelectedSites] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sitesPerPage, setSitesPerPage] = useState(5);
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });
  const [isManager] = useState(true); // Set this based on your auth logic //TODO

  const [showAddModal, setShowAddModal] = useState(false);
  const [newSite, setNewSite] = useState({
    namesite: "",
    location: "",
    supervisor: "",
    machinecount: "",
  });

  const [showEditModal, setShowEditModal] = useState(false);
  const [editingSite, setEditingSite] = useState(null);

  const calculateSitesPerPage = () => {
    const rowHeight = 60;
    const headerHeight = 160;
    const availableHeight = window.innerHeight - headerHeight;
    const rowsPerPage = Math.floor(availableHeight / rowHeight);
    setSitesPerPage(rowsPerPage > 0 ? rowsPerPage : 1);
  };

  useEffect(() => {
    calculateSitesPerPage();
    window.addEventListener("resize", calculateSitesPerPage);
    return () => {
      window.removeEventListener("resize", calculateSitesPerPage);
    };
  }, []);

  useEffect(() => {
    calculateSitesPerPage();
  }, [sites]);

  const handleSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const filteredSites = sites.filter((site) =>
    Object.values(site).some((value) =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const sortedSites = React.useMemo(() => {
    let sortableSites = [...filteredSites];
    if (sortConfig.key) {
      sortableSites.sort((a, b) => {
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
    return sortableSites;
  }, [filteredSites, sortConfig]);

  const indexOfLastSite = currentPage * sitesPerPage;
  const indexOfFirstSite = indexOfLastSite - sitesPerPage;
  const currentSites = sortedSites.slice(indexOfFirstSite, indexOfLastSite);
  const totalPages = Math.ceil(sortedSites.length / sitesPerPage);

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

  const handleAddSite = () => {
    if (!newSite.namesite || !newSite.location || !newSite.supervisor || !newSite.machinecount) {
      alert("All fields are required to add a site.");
      return;
    }
    if (sites.some((site) => site.namesite === newSite.namesite)) {
      alert("Site name must be unique.");
      return;
    }
    setSites((prevSites) => [...prevSites, newSite]);
    setShowAddModal(false);
    setNewSite({
      namesite: "",
      location: "",
      supervisor: "",
      machinecount: "",
    });
  };

  const handleEditSite = () => {
    if (!editingSite.namesite || !editingSite.location || !editingSite.supervisor || !editingSite.machinecount) {
      alert("All fields are required to edit a site.");
      return;
    }

    setSites((prevSites) =>
      prevSites.map((site) =>
        site.namesite === editingSite.namesite ? editingSite : site
      )
    );
    setShowEditModal(false);
    setEditingSite(null);
  };

  const handleDeleteSelected = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${selectedSites.length} selected sites?`
    );
    if (confirmed) {
      setSites((prevSites) =>
        prevSites.filter((site) => !selectedSites.includes(site.namesite))
      );
      setSelectedSites([]);
    }
  };

  const handleSelectAll = (checked) => {
    setSelectedSites(checked ? currentSites.map((site) => site.namesite) : []);
  };

  const handleSelectRow = (namesite, checked) => {
    setSelectedSites((prev) =>
      checked
        ? [...prev, namesite]
        : prev.filter((selectedSite) => selectedSite !== namesite)
    );
  };

  const renderSortIcon = () => {
    return <ArrowUpDown className="inline ml-1 h-3 w-3 text-gray-400" />;
  };

  return (
    <div className="p-4 font-lato text-gray-900 bg-white overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div className="w-96">
          <Input
            placeholder="Search site..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        {isManager && (
          <div className="flex items-center gap-4">
            {selectedSites.length > 0 && (
              <Button
                onClick={handleDeleteSelected}
                className="bg-red-500 text-white hover:opacity-90"
              >
                Delete Selected ({selectedSites.length})
              </Button>
            )}
            <Button
              onClick={() => setShowAddModal(true)}
              className="bg-green-500 text-white"
            >
              Add Site
            </Button>
          </div>
        )}
      </div>

      <Table className="border bg-white">
        <TableHeader>
          <TableRow>
            <TableHead>
              {isManager && (
                <Checkbox
                  checked={
                    selectedSites.length === currentSites.length &&
                    currentSites.length > 0
                  }
                  onCheckedChange={(checked) => handleSelectAll(checked)}
                />
              )}
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("namesite")} className="flex items-center">
                Site Name {renderSortIcon()}
              </button>
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("location")} className="flex items-center">
                Location {renderSortIcon()}
              </button>
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("supervisor")} className="flex items-center">
                Supervisor {renderSortIcon()}
              </button>
            </TableHead>
            <TableHead>
              <button onClick={() => handleSort("machinecount")} className="flex items-center">
                Machine Count {renderSortIcon()}
              </button>
            </TableHead>
            {isManager && <TableHead>Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {currentSites.map((site) => (
            <TableRow
              key={site.namesite}
              className="cursor-pointer hover:bg-gray-50 h-11" // Fixed height for all rows
              onClick={(e) => {
                // Prevent navigation if clicking on checkbox or action buttons
                if (
                  e.target.closest('button') ||
                  e.target.closest('[role="checkbox"]')
                ) {
                  return;
                }
                navigate('/home', { state: { siteId: site.namesite } });
              }}
            >
              <TableCell> {/* Added consistent padding */}
                {isManager && (
                  <Checkbox
                    checked={selectedSites.includes(site.namesite)}
                    onCheckedChange={(checked) => handleSelectRow(site.namesite, checked)}
                  />
                )}
              </TableCell>
              <TableCell className="py-4">{site.namesite}</TableCell>
              <TableCell className="py-4">{site.location}</TableCell>
              <TableCell className="py-4">{site.supervisor}</TableCell>
              <TableCell className="py-4">{site.machinecount}</TableCell>
              {isManager && (
                <TableCell>
                  <div className="flex items-center gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>
                          <Button
                            onClick={() => {
                              setEditingSite(site);
                              setShowEditModal(true);
                            }}
                            className="w-full justify-start"
                            variant="ghost"
                            size="sm"
                          >
                            Edit
                          </Button>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        const confirmed = window.confirm(
                          `Are you sure you want to delete site ${site.namesite}?`
                        );
                        if (confirmed) {
                          setSites((prevSites) =>
                            prevSites.filter((s) => s.namesite !== site.namesite)
                          );
                        }
                      }}
                    >
                      <Trash className="h-4 w-4 text-red-500" />
                    </Button>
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

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-96">
            <h2 className="text-lg font-bold mb-4">Add New Site</h2>
            <Input
              placeholder="Site Name (unique)"
              value={newSite.namesite}
              onChange={(e) => setNewSite({ ...newSite, namesite: e.target.value })}
              className="mb-4"
            />
            <Input
              placeholder="Location"
              value={newSite.location}
              onChange={(e) => setNewSite({ ...newSite, location: e.target.value })}
              className="mb-4"
            />
            <Input
              placeholder="Supervisor"
              value={newSite.supervisor}
              onChange={(e) => setNewSite({ ...newSite, supervisor: e.target.value })}
              className="mb-4"
            />
            <Input
              placeholder="Machine Count"
              value={newSite.machinecount}
              onChange={(e) => setNewSite({ ...newSite, machinecount: e.target.value })}
              className="mb-4"
            />
            <div className="flex justify-end gap-4">
              <Button onClick={() => setShowAddModal(false)} className="bg-gray-500 text-white">
                Cancel
              </Button>
              <Button onClick={handleAddSite} className="bg-green-500 text-white">
                Add
              </Button>
            </div>
          </div>
        </div>
      )}

      {showEditModal && editingSite && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 w-96">
            <h2 className="text-lg font-bold mb-4">Edit Site</h2>
            <Input
              placeholder="Location"
              value={editingSite.location}
              onChange={(e) => setEditingSite({ ...editingSite, location: e.target.value })}
              className="mb-4"
            />
            <Input
              placeholder="Supervisor"
              value={editingSite.supervisor}
              onChange={(e) => setEditingSite({ ...editingSite, supervisor: e.target.value })}
              className="mb-4"
            />
            <Input
              placeholder="Machine Count"
              value={editingSite.machinecount}
              onChange={(e) => setEditingSite({ ...editingSite, machinecount: e.target.value })}
              className="mb-4"
            />
            <div className="flex justify-end gap-4">
              <Button
                onClick={() => {
                  setShowEditModal(false);
                  setEditingSite(null);
                }}
                className="bg-gray-500 text-white"
              >
                Cancel
              </Button>
              <Button onClick={handleEditSite} className="bg-blue-500 text-white">
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}