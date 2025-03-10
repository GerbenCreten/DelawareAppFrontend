import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SiteRow from "../components/SiteRow";

const SiteList = () => {
  const isAdmin = true; // Admin status check
  const navigate = useNavigate();

  const [siteData, setSiteData] = useState([
    {
      Name_Site: "Aalst",
      Address: "Aalststraat 123",
      Supervisor: "John Doe",
      Number_of_machines: "80",
    },
    {
      Name_Site: "Brugge",
      Address: "Brugstraat 456",
      Supervisor: "Jane Smith",
      Number_of_machines: "50",
    },
  ]);

  // State voor popups
  const [showAddPopup, setShowAddPopup] = useState(false);
  const [showRemovePopup, setShowRemovePopup] = useState(false);

  // State voor nieuwe site details
  const [newSite, setNewSite] = useState({
    Name_Site: "",
    Address: "",
    Supervisor: "",
    Number_of_machines: "",
  });

  // State voor foutmeldingen
  const [addSiteError, setAddSiteError] = useState("");
  const [removeSiteName, setRemoveSiteName] = useState("");
  const [removeSiteError, setRemoveSiteError] = useState("");

  // Voeg een nieuwe site toe
  const handleAddSite = () => {
    // Controleer of alle velden zijn ingevuld
    if (
      !newSite.Name_Site ||
      !newSite.Address ||
      !newSite.Supervisor ||
      !newSite.Number_of_machines
    ) {
      setAddSiteError("Please fill out all fields before adding a site.");
      return;
    }

    // Voeg nieuwe site toe en reset foutmelding en velden
    setSiteData([...siteData, newSite]);
    setNewSite({
      Name_Site: "",
      Address: "",
      Supervisor: "",
      Number_of_machines: "",
    });
    setAddSiteError(""); // Reset foutmelding
    setShowAddPopup(false); // Sluit de popup
  };

  // Verwijder een specifieke site
  const handleRemoveSite = () => {
    const siteExists = siteData.some(site => site.Name_Site === removeSiteName);

    // Controleer of de site bestaat
    if (siteExists) {
      setSiteData(siteData.filter(site => site.Name_Site !== removeSiteName));
      setRemoveSiteName(""); // Reset invoerveld
      setRemoveSiteError(""); // Reset foutmelding
      setShowRemovePopup(false); // Sluit de popup
    } else {
      // Toon foutmelding
      setRemoveSiteError(`The site "${removeSiteName}" does not exist.`);
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 bg-white shadow-md rounded-lg border border-gray-200">
      {/* Admin Acties */}
      {isAdmin && (
        <div className="flex justify-between items-center p-4">
          <div className="space-x-4">
            <button
              onClick={() => setShowAddPopup(true)}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Add Site
            </button>
            <button
              onClick={() => setShowRemovePopup(true)}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Remove Site
            </button>
          </div>
          <button
            onClick={() => navigate("/adminpanel")}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Go to Admin Panel
          </button>
        </div>
      )}

      {/* De tabel van sites */}
      <div className="grid grid-cols-7 items-center bg-gray-100 font-bold text-sm border-b border-gray-300 py-2 px-4">
        <div className="text-center">Name Site</div>
        <div className="text-center">Address</div>
        <div className="text-center">Supervisor</div>
        <div className="text-center">Number of Machines</div>
        <div className="text-center">Homepage</div>
      </div>

      {siteData.map((site, index) => (
        <SiteRow
          key={index}
          Name_Site={site.Name_Site}
          Address={site.Address}
          Supervisor={site.Supervisor}
          Number_of_machines={site.Number_of_machines}
          isAdmin={isAdmin}
        />
      ))}

      {/* Add Site Popup */}
      {showAddPopup && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded shadow-lg">
            <h2 className="text-xl font-bold mb-4">Add New Site</h2>
            <input
              type="text"
              placeholder="Name"
              value={newSite.Name_Site}
              onChange={(e) => setNewSite({ ...newSite, Name_Site: e.target.value })}
              className="border-2 border-gray-300 p-2 my-2 w-full rounded"
            />
            <input
              type="text"
              placeholder="Address"
              value={newSite.Address}
              onChange={(e) => setNewSite({ ...newSite, Address: e.target.value })}
              className="border-2 border-gray-300 p-2 my-2 w-full rounded"
            />
            <input
              type="text"
              placeholder="Supervisor"
              value={newSite.Supervisor}
              onChange={(e) => setNewSite({ ...newSite, Supervisor: e.target.value })}
              className="border-2 border-gray-300 p-2 my-2 w-full rounded"
            />
            <input
              type="number"
              placeholder="Number of Machines"
              value={newSite.Number_of_machines}
              onChange={(e) =>
                setNewSite({ ...newSite, Number_of_machines: e.target.value })
              }
              className="border-2 border-gray-300 p-2 my-2 w-full rounded"
            />
            {addSiteError && (
              <p className="text-red-500 text-sm mb-2">{addSiteError}</p>
            )}
            <div className="flex justify-end space-x-2">
              <button
                onClick={handleAddSite}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                Submit
              </button>
              <button
                onClick={() => {
                  setShowAddPopup(false);
                  setAddSiteError(""); // Reset foutmelding bij annuleren
                  setNewSite({
                    Name_Site: "",
                    Address: "",
                    Supervisor: "",
                    Number_of_machines: "",
                  });
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Remove Site Popup */}
      {showRemovePopup && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded shadow-lg">
            <h2 className="text-xl font-bold mb-4">Remove Site</h2>
            <input
              type="text"
              placeholder="Enter site name to remove"
              value={removeSiteName}
              onChange={(e) => setRemoveSiteName(e.target.value)}
              className="border-2 border-gray-300 p-2 my-2 w-full rounded"
            />
            {removeSiteError && (
              <p className="text-red-500 text-sm mb-2">{removeSiteError}</p>
            )}
            <div className="flex justify-end space-x-2">
              <button
                onClick={handleRemoveSite}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Remove
              </button>
              <button
                onClick={() => {
                  setShowRemovePopup(false);
                  setRemoveSiteError(""); // Reset foutmelding bij annuleren
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SiteList;