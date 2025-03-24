import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import { Textarea } from "@/components/ui/textarea.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Card, CardHeader, CardContent } from "@/components/ui/card.tsx";
import { toast } from "sonner"; // For notifications
import { fetchLocations } from "../api/machines";
import { fetchTechnicians } from "../api/users";
import { useGlobal } from "../contexts/Site.context";
import { createService, fetchServiceById, updateService } from "../api/service";

const MaintenanceForm = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // Get the report ID from the URL
  const location = useLocation(); // Get additional data from the location (e.g., machineId)
  const { site } = useGlobal();
  const fileInputRef = useRef(null); // Ref for the file input

  // Form fields with useState
  const [machineId, setMachineId] = useState(location.state?.machineId || "unknown");
  const [technicianId, setTechnicianId] = useState("");
  const [status, setStatus] = useState("Completed");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [reason, setReason] = useState("");
  const [comments, setComments] = useState("");
  const [date, setDate] = useState("");
  const [report, setReport] = useState(null);
  const [reportUrl, setReportUrl] = useState(null); // State for the report URL

  // Dropdown data for locations and technicians
  const [locations, setLocations] = useState([]);
  const [technicians, setTechnicians] = useState([]);

  useEffect(() => {
    if (id !== "new") {
      // Fetch the service details by ID
      fetchServiceById(id)
        .then((service) => {
          setMachineId(service.machineId); // Set machineId from the backend response
          setTechnicianId(service.technicianId);
          setStatus(service.status);
          setStartTime(service.startTime);
          setEndTime(service.endTime);
          setReason(service.reason);
          setComments(service.comments);
          setDate(service.date.split("T")[0]); // Format date to YYYY-MM-DD

          // Convert binary reportFile to a downloadable URL
          if (service.reportFile) {
            const blob = new Blob([new Uint8Array(Object.values(service.reportFile))], { type: "application/pdf" });
            const url = URL.createObjectURL(blob);
            setReportUrl(url);
          }
        })
        .catch((error) => {
          console.error("Error fetching service details:", error);
          toast.error("Failed to load service details.");
        });
    }
  }, [id]);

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

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile && !selectedFile.name.endsWith(".pdf")) {
      toast.error("Only PDF files are allowed!");
      return;
    }
    console.log("Selected file:", selectedFile);
    setReport(selectedFile);
  };

  const handleSave = async () => {
    try {
      if (!technicianId || !date) {
        toast.error("Date and Technician fields are required!");
        return;
      }

      const formData = new FormData();
      formData.append("machineId", machineId);
      formData.append("technicianId", technicianId);
      formData.append("status", status);
      formData.append("startTime", startTime);
      formData.append("endTime", endTime);
      formData.append("reason", reason);
      formData.append("comments", comments);
      formData.append("date", date);

      if (report) {
        formData.append("report", report);
      }

      if (id === "new") {
        await createService(formData);
        toast.success("Maintenance report has been created!");
      } else {
        await updateService(id, formData);
        toast.success("Maintenance report has been updated!");
      }

      navigate(-1);
    } catch (error) {
      console.error("Error saving maintenance report:", error);
      toast.error("Failed to save maintenance report: " + error.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <Card className="max-w-lg w-full shadow-lg rounded-lg">
        <CardHeader className="bg-red-600 text-white p-6 rounded-t-lg text-center">
          <h1 className="text-2xl font-bold">
            Maintenance Report {id !== "new" ? `#${id}` : null}
          </h1>
          <h2 className="text-lg font-medium">Machine ID: {machineId}</h2>
        </CardHeader>

        <CardContent className="p-6 space-y-4">
          <div>
            <label htmlFor="machineTechnician" className="block text-sm font-medium text-gray-700 mb-1">
              Technician *
            </label>
            <select
              id="machineTechnician"
              value={technicianId}
              onChange={(e) => setTechnicianId(e.target.value)}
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

          <div className="space-y-2">
            <Label htmlFor="startTime">Start Time</Label>
            <Input
              id="startTime"
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="endTime">End Time</Label>
            <Input
              id="endTime"
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason">Reason for Maintenance</Label>
            <Textarea
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Enter the reason for maintenance..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="comment">Comments</Label>
            <Textarea
              id="comment"
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Add any additional comments..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Maintenance Date</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="report" className="text-sm font-medium text-gray-700">
              Maintenance Report
            </Label>
            {reportUrl ? (
              <div className="flex items-center space-x-4 bg-gray-100 p-2 rounded-md border border-gray-300">
                <a
                  href={reportUrl}
                  download={`report-${id}.pdf`} // Set a meaningful filename
                  className="text-blue-600 underline"
                >
                  Download Report
                </a>
                <button
                  type="button"
                  className="text-red-600 hover:text-red-800 focus:outline-none"
                  onClick={() => {
                    setReportUrl(null); // Clear the report URL
                    setReport(null); // Clear the report file
                  }}
                >
                  ✕
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Input
                  id="report"
                  type="file"
                  ref={fileInputRef} // Attach the ref to the input
                  onChange={handleFileChange}
                  className="w-full"
                />
                <button
                  type="button"
                  className="text-red-600 hover:text-red-800 focus:outline-none"
                  onClick={() => {
                    setReport(null); // Clear the report file
                    if (fileInputRef.current) {
                      fileInputRef.current.value = ""; // Clear the file input
                    }
                  }}
                >
                  ✕
                </button>
              </div>
            )}
          </div>

          <div className="flex justify-between mt-4">
            <Button
              variant="outline"
              className="w-1/2 mr-2"
              onClick={() => navigate(-1)}
            >
              Back
            </Button>
            <Button
              className={`w-1/2 ml-2 ${!technicianId || !date || (!report && !reportUrl)
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
                }`}
              onClick={handleSave}
              disabled={!technicianId || !date || (!report && !reportUrl)}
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