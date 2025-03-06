import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button"; // Gebruik ChadCN's Button-component

const SiteRow = ({ Name_Site, Address, Supervisor, Number_of_machines }) => {
  const navigate = useNavigate();

  const handleHomePageClick = () => {
    // Navigeer naar de homepage met de naam van de site
    navigate("/home", {
      state: {
        selectedSiteName: Name_Site
      }
    });
  };


  return (
    <div className="grid grid-cols-7 items-center border-b border-gray-300 py-2 px-4">
      <div className="text-center">{Name_Site}</div>
      <div className="text-center">{Address}</div>
      <div className="text-center">{Supervisor}</div>
      <div className="text-center">{Number_of_machines}</div>
      <div className="text-center">
        <Button onClick={handleHomePageClick} variant="default">
          Homepage
        </Button>
      </div>
    </div>
  );
};

export default SiteRow;