import React from "react";
import MachineRow from "../components/MachineRow";

const MachineList = () => {
  const machineData = [
    {
      code: "MCH-001",
      location: "Plant A",
      status: "Active",
      technician: "John Doe",
      uptime: "78:96",
      productionStatus: "Running",
    },
    {
      code: "MCH-002",
      location: "Plant B",
      status: "Inactive",
      technician: "Jane Smith",
      uptime: "00:00",
      productionStatus: "Maintenance",
    },
    {
      code: "MCH-003",
      location: "Plant C",
      status: "Active",
      technician: "Sam Wilson",
      uptime: "12:54",
      productionStatus: "Running",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto mt-10 bg-white shadow-md rounded-lg border border-gray-200">
      <div className="grid grid-cols-7 items-center bg-gray-100 font-bold text-sm border-b border-gray-300 py-2 px-4">
        <div className="text-center">Code</div>
        <div className="text-center">Location</div>
        <div className="text-center">Status</div>
        <div className="text-center">Technician</div>
        <div className="text-center">Uptime</div>
        <div className="text-center">Production Status</div>
        <div className="text-center">Details</div>
      </div>
      {machineData.map((machine, index) => (
        <MachineRow
          key={machine.code}
          code={machine.code}
          location={machine.location}
          status={machine.status}
          technician={machine.technician}
          uptime={machine.uptime}
          productionStatus={machine.productionStatus}
        />
      ))}
    </div>
  );
};

export default MachineList;