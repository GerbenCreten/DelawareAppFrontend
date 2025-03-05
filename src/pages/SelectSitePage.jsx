import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const SiteSelectionApp = () => {
  const [sites, setSites] = useState(["Aalst", "Leuven", "Aaigem", "Ninove"]);
  const [selectedSite, setSelectedSite] = useState(""); // Geselecteerde site opslaan
  const navigate = useNavigate();

  const handleRemoveSite = () => {
    const siteToRemove = prompt("Enter site name to remove:");
    if (siteToRemove && sites.includes(siteToRemove)) {
      setSites(sites.filter((s) => s !== siteToRemove).sort());
      if (selectedSite === siteToRemove) {
        setSelectedSite(""); // Reset selectie als de verwijderde site geselecteerd was
      }
    } else if (siteToRemove) {
      alert("Site not found!");
    }
  };

  const handleAddSite = () => {
    const newSite = prompt("Enter a new site:");
    if (newSite && !sites.includes(newSite)) {
      setSites([...sites, newSite].sort());
    } else if (newSite) {
      alert("Site already exists!");
    }
  };

  const handleAdminPanel = () => {
    navigate("/admin");
  };

  const handleNavigateHome = () => {
    navigate("/home", { state: { site: selectedSite } }
    );
  };

  const handleSiteChange = (event) => {
    setSelectedSite(event.target.value); // Sla de nieuwe geselecteerde waarde op
  };

  return (
    <div className="flex items-center justify-center py-10">
      <Card className="p-6 rounded-2xl shadow-md bg-slate-100">
        <h2 className="text-xl font-bold mb-2">Site Selection</h2>
        <p className="mb-4">Choose site to see details</p>

        <div className="flex items-center">
          {/* Dropdown menu */}
          <select
            className="w-64 p-2 border rounded"
            value={selectedSite}
            onChange={handleSiteChange} // OnChange event-handler
          >
            <option value="">Select Site</option>
            {sites.map((site) => (
              <option key={site} value={site}>
                {site}
              </option>
            ))}
          </select>

          {/* Knop met een pijl naar rechts */}
          <Button
            onClick={handleNavigateHome}
            className="ml-4 px-4 py-2 bg-blue-500 text-white hover:bg-blue-600 flex items-center gap-2"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex gap-4 justify-center mt-4">
          <Button onClick={handleAddSite} className="bg-red-500">
            Add site
          </Button>
          <Button onClick={handleRemoveSite} className="bg-red-500">
            Remove Site
          </Button>
          <Button onClick={handleAdminPanel} className="bg-red-500">
            Admin Panel
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default SiteSelectionApp;