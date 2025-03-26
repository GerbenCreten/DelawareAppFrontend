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
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { MoreVertical, ArrowUpDown } from "lucide-react";

import {
  fetchSites,
  createSite,
  updateSite,
  deleteSite,
  fetchLocations,
} from "../api/sites";
import { fetchResponsibleUsers } from "../api/users";
import { useAuth } from "../contexts/Auth.context";
import { useGlobal } from "../contexts/Site.context";

export default function SelectSite() {
  const { setSite } = useGlobal();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [sites, setSites] = useState([]);
  const [selectedSites, setSelectedSites] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sitesPerPage, setSitesPerPage] = useState(5);
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });

  const [responsibleUsers, setResponsibleUsers] = useState([]);
  const [locations, setLocations] = useState([]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newSite, setNewSite] = useState({
    name: "",
    addressId: "",
    responsible: "",
  });

  const [showEditModal, setShowEditModal] = useState(false);
  const [editingSite, setEditingSite] = useState(null);

  const isManager = user?.role === "Manager";
  const isAdmin = user?.role === "Admin";

  useEffect(() => {
    loadSites();
  }, []);

  async function loadSites() {
    try {
      const data = await fetchSites();
      setSites(data);
    } catch (error) {
      console.error("Error fetching sites:", error);
      toast.error("Failed to load sites.");
    }
  }

  useEffect(() => {
    function calculateSitesPerPage() {
      const rowHeight = 60;
      const headerHeight = 160;
      const availableHeight = window.innerHeight - headerHeight;
      const rowsPerPage = Math.floor(availableHeight / rowHeight);
      setSitesPerPage(rowsPerPage > 0 ? rowsPerPage : 1);
    }
    calculateSitesPerPage();
    window.addEventListener("resize", calculateSitesPerPage);
    return () => window.removeEventListener("resize", calculateSitesPerPage);
  }, []);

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
    const data = [...filteredSites];
    if (sortConfig.key) {
      data.sort((a, b) => {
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
    return data;
  }, [filteredSites, sortConfig]);

  const totalPages = Math.ceil(sortedSites.length / sitesPerPage);
  const currentSites = sortedSites.slice(
    (currentPage - 1) * sitesPerPage,
    currentPage * sitesPerPage
  );

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };
  const prevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handleOpenAddModal = async () => {
    try {
      const users = await fetchResponsibleUsers();
      setResponsibleUsers(users);
      const locs = await fetchLocations();
      setLocations(locs);
    } catch (err) {
      console.error("Error fetching data for add modal:", err);
      toast.error("Failed to fetch user/locations.");
    }
    setShowAddModal(true);
  };

  const handleAddSite = async () => {
    if (!newSite.name || !newSite.addressId || !newSite.responsible) {
      toast.error("All fields are required to add a site.");
      return;
    }
    try {
      await createSite({
        name: newSite.name,
        addressId: Number(newSite.addressId),
        coordinator: Number(newSite.responsible),
      });
      toast.success(`Site "${newSite.name}" added successfully!`);

      const updatedSites = await fetchSites();
      setSites(updatedSites);

      setShowAddModal(false);
      setNewSite({ name: "", addressId: "", responsible: "" });
    } catch (error) {
      console.error("Error adding site:", error);
      toast.error("Failed to add site.");
    }
  };

  const handleOpenEditModal = async (site) => {
    try {
      const users = await fetchResponsibleUsers();
      setResponsibleUsers(users);
      const locs = await fetchLocations();
      setLocations(locs);
    } catch (err) {
      console.error("Error fetching data for edit modal:", err);
      toast.error("Failed to fetch user/locations for edit.");
    }
    setEditingSite(site);
    setShowEditModal(true);
  };

  const handleEditSite = async () => {
    if (!editingSite.name || !editingSite.location) {
      toast.error("Name and Location are required to edit a site.");
      return;
    }
    const payload = {
      name: editingSite.name,
      addressId: Number(editingSite.addressId),
      coordinator: Number(editingSite.coordinator),
    };
    try {
      const updatedSite = await updateSite(editingSite.id, payload);
      toast.success(`Site "${updatedSite.name}" updated successfully!`);

      setSites((prev) =>
        prev.map((s) => (s.id === updatedSite.id ? updatedSite : s))
      );
      setShowEditModal(false);
      setEditingSite(null);
    } catch (error) {
      console.error("Error updating site:", error);
      toast.error("Failed to update site.");
    }
  };

  const handleDeleteSelected = () => {
    if (selectedSites.length === 0) return;
    const confirmed = window.confirm(
      `Are you sure you want to delete ${selectedSites.length} selected sites?`
    );
    if (!confirmed) return;

    selectedSites.forEach(async (siteId) => {
      try {
        await deleteSite(siteId);
      } catch (error) {
        console.error("Error deleting site:", error);
        toast.error("Failed to delete some sites.");
      }
    });
    toast.success(`Successfully deleted ${selectedSites.length} sites`);
    setSites((prev) => prev.filter((site) => !selectedSites.includes(site.id)));
    setSelectedSites([]);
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
    <>
      <div className="p-4 font-lato text-gray-900 bg-white overflow-hidden" data-cy="select-site-container">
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
                onClick={handleOpenAddModal}
                className="bg-green-500 text-white"
              >
                Add Site
              </Button>
            </div>
          )}
        </div>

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
                  setSite({ id: site.id, name: site.name });
                  navigate("/machinelist");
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
                              onClick={() => handleOpenEditModal(site)}
                              className="w-full justify-start"
                              variant="ghost"
                              size="sm"
                            >
                              Edit
                            </Button>
                          </DropdownMenuItem>
                          {isAdmin && (
                            <DropdownMenuItem>
                              <Button
                                data-cy="admin-dashboard-button"
                                onClick={() => {
                                  setSite({ id: site.id, name: site.name });
                                  navigate("/adminpanel");
                                }}
                                className="w-full justify-start"
                                variant="ghost"
                                size="sm"
                              >
                                Admin Dashboard
                              </Button>
                            </DropdownMenuItem>
                          )}
                          {/* Delete item - same style as Edit */}
                          <DropdownMenuItem>
                            <Button
                              data-cy="delete-site-button"
                              onClick={async () => {
                                const confirmed = window.confirm(
                                  `Are you sure you want to delete site "${site.name}"?`
                                );
                                if (confirmed) {
                                  try {
                                    await deleteSite(site.id);
                                    setSites((prev) =>
                                      prev.filter((s) => s.id !== site.id)
                                    );
                                    toast.success(`Site "${site.name}" deleted.`);
                                  } catch (error) {
                                    console.error("Error deleting site:", error);
                                    toast.error("Failed to delete site.");
                                  }
                                }
                              }}
                              className="w-full justify-start"
                              variant="ghost"
                              size="sm"
                            >
                              Delete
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
          <div
            className="flex justify-between items-center mt-4"
            data-cy="pagination-controls"
          >
            <Button
              data-cy="prev-page"
              onClick={prevPage}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <span data-cy="page-info">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              data-cy="next-page"
              onClick={nextPage}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        )}
      </div>

      {showAddModal && (
        <div
          data-cy="add-site-modal"
          className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30"
        >
          <div className="bg-white rounded-lg p-6 w-96">
            <h2 className="text-lg font-bold mb-4">Add New Site</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Site Name *
                </label>
                <Input
                  data-cy="add-site-name-input"
                  placeholder="Site Name"
                  value={newSite.name}
                  onChange={(e) => setNewSite({ ...newSite, name: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location *
                </label>
                <select
                  className="w-full border border-gray-300 rounded px-2 py-1 focus:outline-none"
                  value={newSite.addressId}
                  onChange={(e) =>
                    setNewSite({ ...newSite, addressId: e.target.value })
                  }
                  data-cy="add-site-location-dropdown"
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
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Supervisor (Coordinator) *
                </label>
                <select
                  className="w-full border border-gray-300 rounded px-2 py-1 focus:outline-none"
                  value={newSite.responsible}
                  onChange={(e) => setNewSite({ ...newSite, responsible: e.target.value })}
                  data-cy="add-site-responsible-dropdown"
                >
                  <option value="">-- Select a Supervisor --</option>
                  {responsibleUsers.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.firstname} {u.lastname}
                    </option>
                  ))}
                </select>
              </div>

              <p className="text-sm text-gray-500 italic">* Required fields</p>
            </div>

            <div className="flex justify-end gap-4 mt-6">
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

      {showEditModal && editingSite && (
        <div
          data-cy="edit-site-modal"
          className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30"
        >
          <div className="bg-white rounded-lg p-6 w-96">
            <h2 className="text-lg font-bold mb-4">Edit Site</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Site Name *
                </label>
                <Input
                  placeholder="Site Name"
                  value={editingSite.name}
                  onChange={(e) =>
                    setEditingSite({ ...editingSite, name: e.target.value })
                  }
                  data-cy="edit-site-name-input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location *
                </label>
                <select
                  className="w-full border border-gray-300 rounded px-2 py-1 focus:outline-none"
                  value={editingSite.addressId}
                  onChange={(e) =>
                    setEditingSite({ ...editingSite, addressId: e.target.value })
                  }
                  data-cy="edit-site-location-dropdown"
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
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Supervisor (Coordinator) *
                </label>
                <select
                  className="w-full border border-gray-300 rounded px-2 py-1 focus:outline-none"
                  value={editingSite.coordinator}
                  onChange={(e) =>
                    setEditingSite({ ...editingSite, coordinator: e.target.value })
                  }
                  data-cy="edit-site-responsible-dropdown"
                >
                  <option value="">-- Select a Supervisor --</option>
                  {responsibleUsers.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.firstname} {u.lastname}
                    </option>
                  ))}
                </select>
              </div>

              <p className="text-sm text-gray-500 italic">* Required fields</p>
            </div>

            <div className="flex justify-end gap-4 mt-6">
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
    </>
  );
}
