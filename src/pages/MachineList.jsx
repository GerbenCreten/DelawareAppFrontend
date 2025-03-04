import React from "react";
import MachineRow from "../components/MachineRow.jsx";

const MachineList = () => {
  // Sample data for multiple machines
  const machineData = [
    {
      code: "MCH-001",
      location: "Plant A",
      status: "Active",
      technician: "John Doe",
      uptime: "78:96",
      productionStatus: "Running",
      details: "View Details",
    },
    {
      code: "MCH-002",
      location: "Plant B",
      status: "Inactive",
      technician: "Jane Smith",
      uptime: "00:00",
      productionStatus: "Maintenance",
      details: "View Details",
    },
    {
      code: "MCH-003",
      location: "Plant C",
      status: "Active",
      technician: "Sam Wilson",
      uptime: "12:54",
      productionStatus: "Running",
      details: "View Details",
    }
  ];

  const containerStyle = {
    maxWidth: '1200px',
    margin: '20px auto',
    backgroundColor: '#fff',
    border: '1px solid #ccc',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif'
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    backgroundColor: '#e0e0e0',
    fontWeight: 'bold',
    padding: '5px 10px',
    borderBottom: '1px solid #ccc',
    fontSize: '14px'
  };

  const cellStyle = {
    width: '14.28%',
    textAlign: 'center',
    borderRight: '1px solid #ccc'
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <div style={cellStyle}>Code</div>
        <div style={cellStyle}>Location</div>
        <div style={cellStyle}>Status</div>
        <div style={cellStyle}>Technician</div>
        <div style={cellStyle}>Uptime</div>
        <div style={cellStyle}>Production Status</div>
        <div style={{ ...cellStyle, borderRight: 'none' }}>Details</div>
      </div>
      {machineData.map((machine, index) => (
        <MachineRow
          key={index}
          code={machine.code}
          location={machine.location}
          status={machine.status}
          technician={machine.technician}
          uptime={machine.uptime}
          productionStatus={machine.productionStatus}
          details={machine.details}
        />
      ))}
    </div>
  );
};

export default MachineList;
