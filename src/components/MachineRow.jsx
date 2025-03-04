import React from "react";

const MachineRow = ({ code, location, status, technician, uptime, productionStatus, details, imageUrl }) => {
  const rowStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: '1px solid #ccc',
    fontSize: '14px',
    padding: '5px 10px'
  };

  const cellStyle = {
    width: '14.28%',
    textAlign: 'center',
    borderRight: '1px solid #ccc',
    padding: '2px 5px'
  };

  const statusStyle = {
    padding: '2px 5px',
    borderRadius: '5px',
    fontSize: '12px',
    backgroundColor: status === "Active" ? '#c6f6d5' : '#feb2b2',
    color: status === "Active" ? '#2f855a' : '#c53030'
  };

  const imageStyle = {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    marginRight: '5px'
  };

  return (
    <div style={rowStyle}>
      <div style={cellStyle}>{code}</div>
      <div style={cellStyle}>{location}</div>
      <div style={cellStyle}>
        <span style={statusStyle}>{status}</span>
      </div>
      <div style={cellStyle}>
        <span>{technician}</span>
      </div>
      <div style={cellStyle}>{uptime}</div>
      <div style={cellStyle}>{productionStatus}</div>
      <div style={{ ...cellStyle, borderRight: 'none', color: '#3182ce', cursor: 'pointer' }}>
        {details}
      </div>
    </div>
  );
};

export default MachineRow;
