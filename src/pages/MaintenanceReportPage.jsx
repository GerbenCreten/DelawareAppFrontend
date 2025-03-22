import React, { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import { Textarea } from "@/components/ui/textarea.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Card, CardHeader, CardContent } from "@/components/ui/card.tsx";
import { toast } from "sonner"; // Voor meldingen
import { fetchLocations } from "../api/machines";
import { fetchTechnicians } from "../api/users";
import { useGlobal } from "../contexts/Site.context";
import { createService } from "../api/service";

const MaintenanceForm = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // Haal het rapport-ID uit de URL
  const location = useLocation(); // Haal aanvullende gegevens uit de location (bijv. machineId)
  const { site } = useGlobal();
  // Haal de machineId op uit de state die is meegegeven bij de navigatie
  const machineId = location.state?.machineId || "unknown"; // Voeg een fallback toe als machineId ontbreekt

  // Formulier velden met useState
  const [technician, setTechnician] = useState("Hase van Berkel");
  const [status, setStatus] = useState("Completed");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [reason, setReason] = useState("");
  const [comments, setComments] = useState("");
  const [date, setDate] = useState("");
  const [report, setReport] = useState(null);
  // Dropdown data for locations and technicians
  const [locations, setLocations] = useState([]);
  const [technicians, setTechnicians] = useState([]);

  const [newMachine, setNewMachine] = useState({
    code: "",
    locationId: "",
    technicianId: 0,
    status: "Running",
    productionStatus: "Healthy",
    productionInfo: "",
  });

  // Opslaan van onderhoudsrapport
  const handleSave = async () => {
    try {
      if (!technician || !date) {
        toast.error("Date and Technician fields are required!");
        return;
      }

      if (id === "new") {
        const formData = new FormData();

        // Add all service data to FormData
        formData.append("machineId", Number(machineId));
        formData.append("technicianId", Number(newMachine.technicianId));
        formData.append("status", status);
        formData.append("startTime", startTime);
        formData.append("endTime", endTime);
        formData.append("reason", reason);
        formData.append("comments", comments);
        formData.append("date", date);

        // Add the uploaded file (PDF)
        if (report) {
          formData.append("report", report);
        } else {
          toast.error("Please upload a PDF file!");
          return;
        }

        // Send the FormData to the backend
        await createService(formData);
        toast.success("Maintenance report has been created!");
        navigate(-1);
      } else {
        toast.error("Update not implemented yet");
      }
    } catch (error) {
      console.error("Error saving maintenance report:", error);
      toast.error("Failed to save maintenance report: " + error.message);
    }
  };

  useEffect(() => {
    if (site && site.id) {
      loadDropdownData();
    }
  }, [site]);

  const loadDropdownData = async () => {
    try {
      const locs = await fetchLocations(site.id);
      setLocations(locs);
      const techs = await fetchTechnicians();
      setTechnicians(techs);
    } catch (err) {
      console.error("Error loading dropdown data:", err);
      toast.error("Failed to load dropdown options.");
    }
  };

  // Upload bestand met validatie
  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile && !selectedFile.name.endsWith(".pdf")) {
      toast.error("Only PDF files are allowed!");
      return;
    }
    setReport(selectedFile);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <Card className="max-w-lg w-full shadow-lg rounded-lg">
        {/* Formulier header */}
        <CardHeader className="bg-red-600 text-white p-6 rounded-t-lg text-center">
          <h1 className="text-2xl font-bold">Maintenance Report {id !== "new" ? machineId : null}</h1>
          <h2 className="text-lg font-medium">
            Machine ID: {machineId}
          </h2>
        </CardHeader>

        {/* Formulier content */}
        <CardContent className="p-6 space-y-4">
          {/* Technicus veld */}
          <div>
            <label htmlFor="machineTechnician" className="block text-sm font-medium text-gray-700 mb-1">
              Technician *
            </label>
            <select
              id="machineTechnician"
              value={newMachine.technicianId}
              onChange={(e) => setNewMachine({ ...newMachine, technicianId: e.target.value })}
              className="w-full border border-gray-300 rounded px-2 py-1 focus:outline-none"
            >
              <option value="">-- Select a Technician --</option>
              {technicians.map((tech) => (
                <option key={tech.id} value={tech.id}>
                  {tech.firstname} {tech.lastname}
                </option>
              ))}
            </select>
          </div>

          {/* Status selectie */}
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <select
              id="status"
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Completed">Completed</option>
              <option value="In Progress">In Progress</option>
              <option value="Planned">Planned</option>
            </select>
          </div>

          {/* Starttijd */}
          <div className="space-y-2">
            <Label htmlFor="startTime">Start Time</Label>
            <Input
              id="startTime"
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </div>

          {/* Eindtijd */}
          <div className="space-y-2">
            <Label htmlFor="endTime">End Time</Label>
            <Input
              id="endTime"
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </div>

          {/* Reden veld */}
          <div className="space-y-2">
            <Label htmlFor="reason">Reason for Maintenance</Label>
            <Textarea
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Enter the reason for maintenance..."
            />
          </div>

          {/* Commentaar veld */}
          <div className="space-y-2">
            <Label htmlFor="comment">Comments</Label>
            <Textarea
              id="comment"
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Add any additional comments..."
            />
          </div>

          {/* Datum veld */}
          <div className="space-y-2">
            <Label htmlFor="date">Maintenance Date</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Bestand upload */}
          <div className="space-y-2">
            <Label htmlFor="report">Upload Maintenance Report</Label>
            <Input id="report" type="file" onChange={handleFileChange} />
          </div>

          {/* Actieknoppen */}
          <div className="flex justify-between mt-4">
            <Button
              variant="outline"
              className="w-1/2 mr-2"
              onClick={() => navigate(-1)}
            >
              Back
            </Button>
            <Button
              className={`w-1/2 ml-2 ${!technician || !date
                ? "bg-gray-500" // Gedeactiveerde knop als validatie mislukt
                : "bg-green-600 hover:bg-green-700"
                }`}
              onClick={handleSave}
              disabled={!technician || !date} // Validatie voor opslaan
            >
              Save
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MaintenanceForm;