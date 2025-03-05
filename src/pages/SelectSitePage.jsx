import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const SiteSelectionApp = () => {
  const [sites, setSites] = useState(["Aalst", "Leuven", "Aaigem", "Ninove"]);
  const [selectedSite, setSelectedSite] = useState("");
  const navigate = useNavigate();

  const handleRemoveSite = () => {
    const siteToRemove = prompt("Enter site name to remove:");
    if (siteToRemove && sites.includes(siteToRemove)) {
      setSites(sites.filter((s) => s !== siteToRemove).sort());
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

  return (
    <div className="flex items-center justify-center py-10">
      <Card className="p-6 rounded-2xl shadow-md bg-slate-100">
        <h2 className="text-xl font-bold mb-2">Site Selection</h2>
        <p className="mb-4">Choose site to see details</p>
        <select className="w-64 mb-4 p-2 border rounded">
          <option>Select Site</option>
          {sites.map((site) => (
            <option key={site}>{site}</option>
          ))}
        </select>
        <div className="flex gap-4 justify-center">
          <Button onClick={handleAddSite} className="bg-red-500">Add site</Button>
          <Button onClick={handleRemoveSite} className="bg-red-500">Remove Site</Button>
          <Button onClick={handleAdminPanel} className="bg-red-500">Admin Panel</Button>
        </div>
      </Card>
    </div>
  );
};

export default SiteSelectionApp;
