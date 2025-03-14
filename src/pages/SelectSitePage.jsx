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
import { Trash, MoreVertical, ArrowUpDown } from "lucide-react";
import { fetchSites, createSite, updateSite, deleteSite } from "../api/sites";

export default function SelectSite() {
  const navigate = useNavigate();

  // sites should now include:
  //   id, name, location (displayed city), addressId, coordinator (numeric id), responsible (display string), machineCount
  const [sites, setSites] = useState([]);
  const [selectedSites, setSelectedSites] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sitesPerPage, setSitesPerPage] = useState(5);
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });
  const [isManager] = useState(true);

  // For adding a site, assume the user supplies an Address ID directly.
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSite, setNewSite] = useState({
    name: "",
    addressId: "", // numeric id (as string for input, then converted)
    responsible: "", // you may want this to be a numeric input or a select in a real app
    machineCount: "",
  });

  // For editing a site, we store the full site object as returned from GET.
  // That object includes both a display location and the underlying addressId,
  // as well as a numeric coordinator id and the supervisor's display name.
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingSite, setEditingSite] = useState(null);

  // Calculate rows per page based on available window height.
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

  // Fetch sites on mount.
  useEffect(() => {
    fetchSites()
      .then((data) => setSites(data))
      .catch((error) => console.error("Error fetching sites:", error));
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

  const filteredSites = React.useMemo(() => {
    if (!searchTerm) return sites;
    const term = searchTerm.toLowerCase().trim();
    return sites.filter((site) => {
      return (
        site.name.toLowerCase().includes(term) ||
        site.location.toLowerCase().includes(term) ||
        site.responsible.toLowerCase().includes(term) ||
        site.machineCount.toString().includes(term)
      );
    });
  }, [sites, searchTerm]);

  const sortedSites = React.useMemo(() => {
    let sortable = [...filteredSites];
    if (sortConfig.key) {
      sortable.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        if (sortConfig.key === "machineCount") {
          const aNum = parseInt(aValue, 10);
          const bNum = parseInt(bValue, 10);
          return sortConfig.direction === "ascending" ? aNum - bNum : bNum - aNum;
        }
        if (typeof aValue === "string" && typeof bValue === "string") {
          return sortConfig.direction === "ascending"
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        }
        return 0;
      });
    }
    return sortable;
  }, [filteredSites, sortConfig]);

  const indexOfLastSite = currentPage * sitesPerPage;
  const indexOfFirstSite = indexOfLastSite - sitesPerPage;
  const currentSites = sortedSites.slice(indexOfFirstSite, indexOfLastSite);
  const totalPages = Math.ceil(sortedSites.length / sitesPerPage);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleAddSite = () => {
    if (
      !newSite.name ||
      !newSite.addressId ||
      !newSite.responsible ||
      !newSite.machineCount
    ) {
      alert("All fields are required to add a site.");
      return;
    }
    const payload = {
      name: newSite.name,
      addressId: Number(newSite.addressId),
      coordinator: Number(newSite.responsible),
      machineCount: Number(newSite.machineCount),
    };
    createSite(payload)
      .then((createdSite) => {
        setSites((prev) => [...prev, createdSite]);
        setShowAddModal(false);
        setNewSite({
          name: "",
          addressId: "",
          responsible: "",
          machineCount: "",
        });
      })
      .catch((error) => {
        console.error("Error adding site:", error);
      });
  };

  // Update handler now uses the stored coordinator (numeric) value,
  // rather than trying to convert a name.
  const handleEditSite = () => {
    if (
      !editingSite.name ||
      !editingSite.location ||
      !editingSite.machineCount
    ) {
      alert("All fields are required to edit a site.");
      return;
    }
    // Build the update payload using the stored addressId and coordinator.
    const payload = {
      name: editingSite.name,
      addressId: editingSite.addressId, // stored numeric id from GET
      coordinator: editingSite.coordinator, // stored numeric coordinator id
      machineCount: Number(editingSite.machineCount),
    };
    updateSite(editingSite.id, payload)
      .then((updatedSite) => {
        setSites((prev) =>
          prev.map((site) => (site.id === updatedSite.id ? updatedSite : site))
        );
        setShowEditModal(false);
        setEditingSite(null);
      })
      .catch((error) => {
        console.error("Error updating site:", error);
      });
  };

  const handleDeleteSelected = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${selectedSites.length} selected sites?`
    );
    if (confirmed) {
      selectedSites.forEach((siteId) => {
        deleteSite(siteId).catch((error) =>
          console.error("Error deleting site:", error)
        );
      });
      setSites((prev) => prev.filter((site) => !selectedSites.includes(site.id)));
      setSelectedSites([]);
    }
  };

  const handleSelectAll = (checked) => {
    setSelectedSites(checked ? currentSites.map((s) => s.id) : []);
  };

  const handleSelectRow = (siteId, checked) => {
    setSelectedSites((prev) =>
      checked ? [...prev, siteId] : prev.filter((id) => id !== siteId)
    );
  };

  const renderSortIcon = () => (
    <ArrowUpDown className="inline ml-1 h-3 w-3 text-gray-400" />
  );

  return (
    <div className="p-4 font-lato text-gray-900 bg-white overflow-hidden" data-cy="select-site-container">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-4">
        <div className="w-96">
          <Input
            data-cy="search-input"
            placeholder="Search site..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full"
          />
        </div>
        {isManager && (
          <div className="flex items-center gap-4">
            {selectedSites.length > 0 && (
              <Button
                data-cy="delete-selected-button"
                onClick={handleDeleteSelected}
                className="bg-red-500 text-white hover:opacity-90"
              >
                Delete Selected ({selectedSites.length})
              </Button>
            )}
            <Button
              data-cy="add-site-button"
              onClick={() => setShowAddModal(true)}
              className="bg-green-500 text-white"
            >
              Add Site
            </Button>
          </div>
        )}
      </div>

      {/* Sites Table */}
      <Table className="border bg-white" data-cy="sites-table">
        <TableHeader>
          <TableRow>
            <TableHead>
              {isManager && (
                <Checkbox
                  data-cy="select-all-checkbox"
                  checked={
                    selectedSites.length === currentSites.length &&
                    currentSites.length > 0
                  }
                  onCheckedChange={(checked) => handleSelectAll(checked)}
                />
              )}
            </TableHead>
            <TableHead>
              <button
                data-cy="sort-name"
                onClick={() => handleSort("name")}
                className="flex items-center"
              >
                Site Name {renderSortIcon()}
              </button>
            </TableHead>
            <TableHead>
              <button
                onClick={() => handleSort("location")}
                className="flex items-center"
              >
                Location {renderSortIcon()}
              </button>
            </TableHead>
            <TableHead>
              <button
                onClick={() => handleSort("responsible")}
                className="flex items-center"
              >
                Supervisor {renderSortIcon()}
              </button>
            </TableHead>
            <TableHead>
              <button
                onClick={() => handleSort("machineCount")}
                className="flex items-center"
              >
                Machine Count {renderSortIcon()}
              </button>
            </TableHead>
            {isManager && <TableHead>Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {currentSites.map((site) => (
            <TableRow
              key={site.id}
              data-cy={`site-row-${site.id}`}
              className="cursor-pointer hover:bg-gray-50 h-11"
              onClick={(e) => {
                if (
                  e.target.closest("button") ||
                  e.target.closest("[role='checkbox']")
                ) {
                  return;
                }
                navigate("/home", { state: { siteId: site.id } });
              }}
            >
              <TableCell>
                {isManager && (
                  <Checkbox
                    data-cy={`site-checkbox-${site.id}`}
                    checked={selectedSites.includes(site.id)}
                    onCheckedChange={(checked) => handleSelectRow(site.id, checked)}
                  />
                )}
              </TableCell>
              <TableCell data-cy={`site-name-${site.id}`} className="py-4">
                {site.name}
              </TableCell>
              <TableCell data-cy="site-location" className="py-4">
                {site.location}
              </TableCell>
              <TableCell className="py-4">{site.responsible}</TableCell>
              <TableCell className="py-4">{site.machineCount}</TableCell>
              {isManager && (
                <TableCell data-cy="site-actions">
                  <div className="flex items-center gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" data-cy="3dotmenu" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>
                          <Button
                            data-cy="edit-site-button"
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
                        <DropdownMenuItem>
                          <Button
                            data-cy="admin-dashboard-button"
                            onClick={() => {
                              navigate("/adminpanel", {
                                state: { siteId: site.id },
                              });
                            }}
                            className="w-full justify-start"
                            variant="ghost"
                            size="sm"
                          >
                            Admin Dashboard
                          </Button>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        const confirmed = window.confirm(
                          `Are you sure you want to delete site "${site.name}"?`
                        );
                        if (confirmed) {
                          deleteSite(site.id)
                            .then(() => {
                              setSites((prev) =>
                                prev.filter((s) => s.id !== site.id)
                              );
                            })
                            .catch((error) =>
                              console.error("Error deleting site:", error)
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

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-4" data-cy="pagination-controls">
          <Button data-cy="prev-page" onClick={prevPage} disabled={currentPage === 1}>
            Previous
          </Button>
          <span data-cy="page-info">
            Page {currentPage} of {totalPages}
          </span>
          <Button data-cy="next-page" onClick={nextPage} disabled={currentPage === totalPages}>
            Next
          </Button>
        </div>
      )}

      {/* Add Site Modal */}
      {showAddModal && (
        <div
          data-cy="add-site-modal"
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
        >
          <div className="bg-white rounded-lg p-6 w-96">
            <h2 className="text-lg font-bold mb-4">Add New Site</h2>
            <Input
              data-cy="add-site-name-input"
              placeholder="Site Name"
              value={newSite.name}
              onChange={(e) => setNewSite({ ...newSite, name: e.target.value })}
              className="mb-4"
            />
            {/* For adding, user inputs the numeric Address ID */}
            <Input
              data-cy="add-site-addressid-input"
              placeholder="Address ID"
              value={newSite.addressId}
              onChange={(e) =>
                setNewSite({ ...newSite, addressId: e.target.value })
              }
              className="mb-4"
            />
            <Input
              data-cy="add-site-responsible-input"
              placeholder="Supervisor (Coordinator ID)"
              value={newSite.responsible}
              onChange={(e) =>
                setNewSite({ ...newSite, responsible: e.target.value })
              }
              className="mb-4"
            />
            <Input
              data-cy="add-site-machinecount-input"
              placeholder="Machine Count"
              value={newSite.machineCount}
              onChange={(e) =>
                setNewSite({ ...newSite, machineCount: e.target.value })
              }
              className="mb-4"
            />
            <div className="flex justify-end gap-4">
              <Button
                data-cy="cancel-add-site"
                onClick={() => setShowAddModal(false)}
                className="bg-gray-500 text-white"
              >
                Cancel
              </Button>
              <Button
                data-cy="confirm-add-site"
                onClick={handleAddSite}
                className="bg-green-500 text-white"
              >
                Add
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Site Modal */}
      {showEditModal && editingSite && (
        <div
          data-cy="edit-site-modal"
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
        >
          <div className="bg-white rounded-lg p-6 w-96">
            <h2 className="text-lg font-bold mb-4">Edit Site</h2>
            <Input
              placeholder="Site Name"
              value={editingSite.name}
              onChange={(e) =>
                setEditingSite({ ...editingSite, name: e.target.value })
              }
              className="mb-4"
              data-cy="edit-site-name-input"
            />
            {/* Display the human‑readable location */}
            <Input
              placeholder="Location"
              value={editingSite.location}
              onChange={(e) =>
                setEditingSite({ ...editingSite, location: e.target.value })
              }
              className="mb-4"
              data-cy="edit-site-location-input"
            />
            {/* Show Supervisor as read‑only so that we use the stored numeric coordinator */}
            <Input
              placeholder="Supervisor"
              value={editingSite.responsible}
              disabled
              className="mb-4"
              data-cy="edit-site-responsible-input"
            />
            <Input
              placeholder="Machine Count"
              value={editingSite.machineCount}
              onChange={(e) =>
                setEditingSite({ ...editingSite, machineCount: e.target.value })
              }
              className="mb-4"
              data-cy="edit-site-machinecount-input"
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
              <Button
                onClick={handleEditSite}
                className="bg-blue-500 text-white"
                data-cy="save-changes-button"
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
