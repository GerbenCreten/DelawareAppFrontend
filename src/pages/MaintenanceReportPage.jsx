import React, { useState } from 'react';

const MaintenanceForm = () => {
  const [technician, setTechnician] = useState('Hase van Berkel');
  const [status, setStatus] = useState('Completed');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [reason, setReason] = useState('');
  const [comment, setComment] = useState('');
  const [date, setDate] = useState('');
  const [report, setReport] = useState(null);

  const handleSave = () => {
    // Handle save logic here
    console.log('Form Data:', {
      technician,
      status,
      startTime,
      endTime,
      reason,
      comment,
      date,
      report
    });
  };

  const handleFileChange = (event) => {
    setReport(event.target.files[0]);
  };

  return (
    <div>
      <style>{`
        body, html {
          height: 100%;
          margin: 0;
          font-family: Arial, sans-serif;
          background-color: #f0f0f0;
        }

        .container {
          padding: 20px;
          background-color: #c42828;
          border-radius: 8px;
          max-width: 600px;
          margin: auto;
          height: 100%;
          box-sizing: border-box;
          color: white;
        }

        .form-group {
          margin-bottom: 15px;
        }

        .form-group label {
          display: block;
          margin-bottom: 5px;
          font-weight: bold;
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
          width: 100%;
          padding: 8px;
          box-sizing: border-box;
          background-color: white;
          border: 1px solid #555;
          color: black;
        }

        .form-group input[type="time"],
        .form-group input[type="date"],
        .form-group input[type="file"] {
          width: calc(100% - 22px);
        }

        .button-group {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
        }

        .button-group button {
          padding: 10px 20px;
          margin: 5px;
          border: none;
          border-radius: 4px;
          background-color: black;
          color: white;
          cursor: pointer;
          flex: 1 1 45%;
        }

        .button-group button:hover {
          background-color: black;
        }

        @media (max-width: 600px) {
          .container {
            padding: 10px;
            border-radius: 0;
          }

          .button-group {
            flex-direction: column;
          }

          .button-group button {
            width: 100%;
          }
        }
      `}</style>

      <div className="container">
        <div className="form-group">
          <label>Technician:</label>
          <input
            type="text"
            value={technician}
            onChange={(e) => setTechnician(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Status:</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Completed">Completed</option>
            <option value="In Progress">In Progress</option>
            <option value="Planned">Planned</option>
          </select>
        </div>
        <div className="form-group">
          <label>Start time:</label>
          <input
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>End time:</label>
          <input
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Reason maintenance:</label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          ></textarea>
        </div>
        <div className="form-group">
          <label>Comment:</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          ></textarea>
        </div>
        <div className="form-group">
          <label>Date maintenance:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Maintenance report:</label>
          <input type="file" onChange={handleFileChange} />
        </div>
        <div className="button-group">
          <button onClick={() => alert('Back button clicked')}>Back</button>
          <button onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
};

export default MaintenanceForm;
