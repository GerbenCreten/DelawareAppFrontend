import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button"; // Gebruik ChadCN's Button-component

const MachineRow = ({ code, location, status, technician, uptime, productionStatus }) => {
  const navigate = useNavigate();

  const handleDetailsClick = () => {
    navigate(`/machine/${code}`);
  };

  return (
    <div className="grid grid-cols-7 items-center border-b border-gray-300 py-2 px-4">
      <div className="text-center">{code}</div>
      <div className="text-center">{location}</div>
      <div className={`text-center ${status === "Active" ? "text-green-500" : "text-red-500"}`}>
        {status}
      </div>
      <div className="text-center">{technician}</div>
      <div className="text-center">{uptime}</div>
      <div className="text-center text-gray-600">{productionStatus}</div>
      <div className="text-center">
        <Button onClick={handleDetailsClick} variant="default">
          View Details
        </Button>
      </div>
    </div>
  );
};

export default MachineRow;