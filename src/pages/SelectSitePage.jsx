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
import { Trash, MoreVertical, ArrowUpDown } from "lucide-react";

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

export default function SiteList() {
  const { globalVar, setGlobalVar } = useGlobal();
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
                    checked={selectedSites.length === currentSites.length && currentSites.length > 0}
                    onCheckedChange={(checked) => handleSelectAll(checked)}
                  />
                )}
              </TableHead>
              <TableHead>
                <button data-cy="sort-namesite" onClick={() => handleSort("namesite")} className="flex items-center">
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
                data-cy={`site-row-${site.namesite}`}
                className="cursor-pointer hover:bg-gray-50 h-11" // Fixed height for all rows
                onClick={(e) => {
                  // Prevent navigation if clicking on checkbox or action buttons
                  if (
                    e.target.closest('button') ||
                    e.target.closest('[role="checkbox"]')
                  ) {
                    return;
                  }
                  setGlobalVar(site.namesite)
                  navigate('/home');
                }}
              >
                <TableCell> {/* Added consistent padding */}
                  {isManager && (
                    <Checkbox
                      data-cy={`site-checkbox-${site.namesite}`}
                      checked={selectedSites.includes(site.namesite)}
                      onCheckedChange={(checked) => handleSelectRow(site.namesite, checked)}
                    />
                  )}
                </TableCell>
                <TableCell data-cy={`site-name-${site.namesite}`} className="py-4">{site.namesite}</TableCell>
                <TableCell data-cy="site-location" className="py-4">{site.location}</TableCell>
                <TableCell className="py-4">{site.supervisor}</TableCell>
                <TableCell className="py-4">{site.machinecount}</TableCell>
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
                                setGlobalVar(site.namesite)
                                navigate('/adminpanel');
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

        {showAddModal && (
          <div data-cy="add-site-modal" className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white rounded-lg p-6 w-96">
              <h2 className="text-lg font-bold mb-4">Add New Site</h2>
              <Input
                data-cy="add-site-name-input"
                placeholder="Site Name (unique)"
                value={newSite.namesite}
                onChange={(e) => setNewSite({ ...newSite, namesite: e.target.value })}
                className="mb-4"
              />
              <Input
                data-cy="add-site-location-input"
                placeholder="Location"
                value={newSite.location}
                onChange={(e) => setNewSite({ ...newSite, location: e.target.value })}
                className="mb-4"
                input name="location"
              />
              <Input
                data-cy="add-site-supervisor-input"
                placeholder="Supervisor"
                value={newSite.supervisor}
                onChange={(e) => setNewSite({ ...newSite, supervisor: e.target.value })}
                className="mb-4"
                input name="supervisor"
              />
              <Input
                data-cy="add-site-machinecount-input"
                placeholder="Machine Count"
                value={newSite.machinecount}
                onChange={(e) => setNewSite({ ...newSite, machinecount: e.target.value })}
                className="mb-4"
                input name="machinecount"
              />
              <div className="flex justify-end gap-4">
                <Button data-cy="cancel-add-site" onClick={() => setShowAddModal(false)} className="bg-gray-500 text-white">
                  Cancel
                </Button>
                <Button data-cy="confirm-add-site" onClick={handleAddSite} className="bg-green-500 text-white">
                  Add
                </Button>
              </div>
            </div>
          </div>
        )}

        {showEditModal && editingSite && (
          <div data-cy="edit-site-modal" className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white rounded-lg p-6 w-96">
              <h2 className="text-lg font-bold mb-4">Edit Site</h2>
              <Input
                placeholder="Location"
                value={editingSite.location}
                onChange={(e) => setEditingSite({ ...editingSite, location: e.target.value })}
                className="mb-4"
                data-cy="edit-site-location-input"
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
                <Button onClick={handleEditSite} className="bg-blue-500 text-white" data-cy="save-changes-button">
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
