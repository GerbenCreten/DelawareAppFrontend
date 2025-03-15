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
  Trash,
  MoreVertical,
  ArrowUpDown,
} from "lucide-react";
import { toast } from "sonner";

const mockData = [

  { id: "fsd", namesite: "B1", location: "Aalst", supervisor: "Jeff", machinecount: "1" },
  { id: "fds", namesite: "B2", location: "B", supervisor: "a", machinecount: "80" },
  { id: "ht", namesite: "B3", location: "Aalst", supervisor: "z", machinecount: "100" },
  { id: "ef", namesite: "A4", location: "Aalst", supervisor: "Jeff", machinecount: "80" },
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

  const filteredSites = React.useMemo(() => {
    if (!searchTerm) return sites;

    const searchTermLower = searchTerm.toLowerCase().trim();

    return sites.filter((site) => {
      // Extract numeric part from site name if it exists
      const siteNameNumber = site.namesite.match(/\d+/);

      return (
        // If searching for a number and site name has a number, compare numerically
        (siteNameNumber && !isNaN(searchTermLower)
          ? siteNameNumber[0] === searchTermLower
          : site.namesite.toLowerCase().includes(searchTermLower)) ||
        site.location.toLowerCase().includes(searchTermLower) ||
        site.supervisor.toLowerCase().includes(searchTermLower) ||
        site.machinecount.toString().includes(searchTermLower)
      );
    });
  }, [sites, searchTerm]);

  const sortedSites = React.useMemo(() => {
    let sortableSites = [...filteredSites];
    if (sortConfig.key) {
      sortableSites.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];

        // Handle numeric sorting for machinecount
        if (sortConfig.key === 'machinecount') {
          const aNum = parseInt(aValue);
          const bNum = parseInt(bValue);
          return sortConfig.direction === "ascending"
            ? aNum - bNum
            : bNum - aNum;
        }

        // Handle namesite sorting with letter-number combinations
        if (sortConfig.key === 'namesite') {
          // Split into letter and number parts
          const aMatch = aValue.match(/([A-Za-z]+)(\d+)/);
          const bMatch = bValue.match(/([A-Za-z]+)(\d+)/);

          if (aMatch && bMatch) {
            const [, aLetters, aNumber] = aMatch;
            const [, bLetters, bNumber] = bMatch;

            // First compare letters
            const letterCompare = aLetters.localeCompare(bLetters);
            if (letterCompare !== 0) {
              return sortConfig.direction === "ascending"
                ? letterCompare
                : -letterCompare;
            }

            // If letters are same, compare numbers
            const aNum = parseInt(aNumber);
            const bNum = parseInt(bNumber);
            return sortConfig.direction === "ascending"
              ? aNum - bNum
              : bNum - aNum;
          }
        }

        // For other string columns (location, supervisor), compare character by character
        const minLength = Math.min(aValue.length, bValue.length);

        for (let i = 0; i < minLength; i++) {
          if (aValue[i] !== bValue[i]) {
            const comparison = aValue[i].localeCompare(bValue[i]);
            return sortConfig.direction === "ascending"
              ? comparison
              : -comparison;
          }
        }

        // If all characters match up to the minimum length, shorter string comes first
        const lengthComparison = aValue.length - bValue.length;
        return sortConfig.direction === "ascending"
          ? lengthComparison
          : -lengthComparison;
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
      toast.error("All fields are required to add a site");
      return;
    }
    if (sites.some((site) => site.namesite === newSite.namesite)) {
      toast.error("Site name must be unique");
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
    toast.success(`Site ${newSite.namesite} has been added successfully`);
  };

  const handleEditSite = () => {
    if (!editingSite.namesite || !editingSite.location || !editingSite.supervisor || !editingSite.machinecount) {
      toast.error("All fields are required");
      return;
    }

    setSites((prevSites) =>
      prevSites.map((site) =>
        site.namesite === editingSite.namesite ? editingSite : site
      )
    );
    setShowEditModal(false);
    setEditingSite(null);
    toast.success(`Site ${editingSite.namesite} has been updated successfully`);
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
      toast.success(`Successfully deleted ${selectedSites.length} sites`);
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
    <div className="p-4 font-lato text-gray-900 bg-white overflow-hidden" data-cy="site-list-container">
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
                navigate('/home', { state: { siteId: site.namesite } });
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
                              navigate('/adminpanel', { state: { siteId: site.namesite } });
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
                          toast.success(`Site ${site.namesite} has been deleted successfully`);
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
            <div className="space-y-4">
              <div>
                <label htmlFor="siteName" className="block text-sm font-medium text-gray-700 mb-1">
                  Site Name *
                </label>
                <Input
                  id="siteName"
                  data-cy="add-site-name-input"
                  placeholder="Enter unique site name"
                  value={newSite.namesite}
                  onChange={(e) => setNewSite({ ...newSite, namesite: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                  Location *
                </label>
                <Input
                  id="location"
                  data-cy="add-site-location-input"
                  placeholder="Enter site location"
                  value={newSite.location}
                  onChange={(e) => setNewSite({ ...newSite, location: e.target.value })}
                  name="location"
                />
              </div>
              <div>
                <label htmlFor="supervisor" className="block text-sm font-medium text-gray-700 mb-1">
                  Supervisor *
                </label>
                <Input
                  id="supervisor"
                  data-cy="add-site-supervisor-input"
                  placeholder="Enter supervisor name"
                  value={newSite.supervisor}
                  onChange={(e) => setNewSite({ ...newSite, supervisor: e.target.value })}
                  name="supervisor"
                />
              </div>
              <div>
                <label htmlFor="machineCount" className="block text-sm font-medium text-gray-700 mb-1">
                  Machine Count *
                </label>
                <Input
                  id="machineCount"
                  data-cy="add-site-machinecount-input"
                  placeholder="Enter number of machines"
                  value={newSite.machinecount}
                  onChange={(e) => setNewSite({ ...newSite, machinecount: e.target.value })}
                  name="machinecount"
                  type="number"
                />
              </div>
              <p className="text-sm text-gray-500 italic">* Required fields</p>
            </div>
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
            <h2 className="text-lg font-bold mb-4">Edit Site: {editingSite.namesite}</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="editLocation" className="block text-sm font-medium text-gray-700 mb-1">
                  Location *
                </label>
                <Input
                  id="editLocation"
                  placeholder="Enter site location"
                  value={editingSite.location}
                  onChange={(e) => setEditingSite({ ...editingSite, location: e.target.value })}
                  data-cy="edit-site-location-input"
                />
              </div>
              <div>
                <label htmlFor="editSupervisor" className="block text-sm font-medium text-gray-700 mb-1">
                  Supervisor *
                </label>
                <Input
                  id="editSupervisor"
                  placeholder="Enter supervisor name"
                  value={editingSite.supervisor}
                  onChange={(e) => setEditingSite({ ...editingSite, supervisor: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="editMachineCount" className="block text-sm font-medium text-gray-700 mb-1">
                  Machine Count *
                </label>
                <Input
                  id="editMachineCount"
                  placeholder="Enter number of machines"
                  value={editingSite.machinecount}
                  onChange={(e) => setEditingSite({ ...editingSite, machinecount: e.target.value })}
                  type="number"
                />
              </div>
              <p className="text-sm text-gray-500 italic">* Required fields</p>
            </div>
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
  );
}