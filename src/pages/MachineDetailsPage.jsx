import React from "react";

const MachineDetailPage = () => {
  const machine = {
    site: "Aalst",
    code: "MCH-001",
    location: "Groundfloor",
    productInfo: "Spaghetti",
    status: "Online",
    productionStatus: "Healthy",
    uptime: "00:00:00",
    technician: "Hase van Berkel",
    daysSinceLastMaintenance: 54,
    nextMaintenance: "2021-04-07",
    lastMaintenance: "2021-04-07"
  };

  return (
    <div style={{ display: "flex", padding: "20px", backgroundColor: "#c42828", borderRadius: "20px" }}>
      <div style={{ flex: 1, padding: "20px" }}>
        <button style={{ marginBottom: "20px", backgroundColor: "black", color: "white", padding: "5px 10px" }}>Back</button>
        <div>
          <p>Site: {machine.site}</p>
          <p>Code: {machine.code}</p>
          <p>Locatie: {machine.location}</p>
          <p>Productinfo: {machine.productInfo}</p>
          <p>Status: {machine.status}</p>
          <p>Production status: {machine.productionStatus}</p>
          <p>Uptime: {machine.uptime}</p>
          <p>Technician: {machine.technician}</p>
          <p>Days since Last maintenance: {machine.daysSinceLastMaintenance}</p>
        </div>
        <div style={{ marginTop: "20px" }}>
          <button style={{ padding: "20px", marginRight: "20px" }}>Start</button>
          <button style={{ padding: "20px", backgroundColor: "black", color: "white" }}>Stop</button>
        </div>
      </div>
      <div style={{ flex: 1, padding: "20px" }}>
        <p>Date next maintenance: {machine.nextMaintenance}</p>
        <p>Date last maintenance: {machine.lastMaintenance}</p>
      </div>
    </div>
  );
};

export default MachineDetailPage;
