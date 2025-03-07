import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Card, CardHeader, CardContent } from "@/components/ui/card.tsx";
import { toast } from "sonner";

const AddUser = ({ onClose }) => {
  const navigate = useNavigate();

  // Form fields with useState
  const [naam, setNaam] = useState("");
  const [voornaam, setVoornaam] = useState("");
  const [geboortedatum, setGeboortedatum] = useState("");
  const [adres, setAdres] = useState("");
  const [email, setEmail] = useState("");
  const [gsm, setGsm] = useState("");
  const [rol, setRol] = useState("Technieker"); // Default rol
  const [status, setStatus] = useState("Actief"); // Default status

  // Save user function
  const handleSave = () => {
    // Required fields validation
    if (!naam || !voornaam || !geboortedatum || !adres || !email) {a
      return;
    }

    // Technieker role requires GSM
    if (rol === "Technieker" && !gsm) {
      toast.error("GSM is required for Technieker role!");
      return;
    }

    const data = {
      naam,
      voornaam,
      geboortedatum,
      adres,
      email,
      gsm,
      rol,
      status,
    };

    console.log("Form data opgeslagen:", data);
    toast.success("User has been saved!");
    
    // Use onClose prop instead of navigate
    if (onClose) {
      onClose();
    } else {
      navigate(-1); // Fallback if onClose not provided
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <Card className="max-w-lg w-full shadow-lg rounded-lg">
        {/* Form header */}
        <CardHeader className="bg-red-600 text-white p-6 rounded-t-lg text-center">
          <h1 className="text-2xl font-bold">Add User</h1>
        </CardHeader>

        {/* Form content */}
        <CardContent className="p-6 space-y-4">
          {/* Naam field */}
          <div className="space-y-2">
            <Label htmlFor="naam">Naam</Label>
            <Input
              id="naam"
              type="text"
              value={naam}
              onChange={(e) => setNaam(e.target.value)}
              placeholder="Enter Naam"
            />
          </div>

          {/* Voornaam field */}
          <div className="space-y-2">
            <Label htmlFor="voornaam">Voornaam</Label>
            <Input
              id="voornaam"
              type="text"
              value={voornaam}
              onChange={(e) => setVoornaam(e.target.value)}
              placeholder="Enter Voornaam"
            />
          </div>

          {/* Geboortedatum field */}
          <div className="space-y-2">
            <Label htmlFor="geboortedatum">Geboortedatum</Label>
            <Input
              id="geboortedatum"
              type="date"
              value={geboortedatum}
              onChange={(e) => setGeboortedatum(e.target.value)}
            />
          </div>

          {/* Adres field */}
          <div className="space-y-2">
            <Label htmlFor="adres">Adres</Label>
            <Input
              id="adres"
              type="text"
              value={adres}
              onChange={(e) => setAdres(e.target.value)}
              placeholder="Enter Adres"
            />
          </div>

          {/* Email field */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
            />
          </div>

          {/* Gsm field */}
          <div className="space-y-2">
            <Label htmlFor="gsm">Gsm (Optional, required for Technieker)</Label>
            <Input
              id="gsm"
              type="tel"
              value={gsm}
              onChange={(e) => setGsm(e.target.value)}
              placeholder="Enter Gsm"
            />
          </div>

          {/* Rol selectie */}
          <div className="space-y-2">
            <Label htmlFor="rol">Rol</Label>
            <select
              id="rol"
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none"
              value={rol}
              onChange={(e) => setRol(e.target.value)}
            >
              <option value="Technieker">Technieker</option>
              <option value="Magazijnier">Magazijnier</option>
              <option value="Teamleader">Teamleader</option>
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
              <option value="Actief">Actief</option>
              <option value="Inactief">Inactief</option>
            </select>
          </div>

          {/* Action buttons */}
          <div className="flex justify-between mt-4">
            <Button
              variant="outline"
              className="w-1/2 mr-2"
              onClick={onClose || (() => navigate(-1))}
            >
              Back
            </Button>
            <Button
              className="w-1/2 ml-2 bg-green-600 hover:bg-green-700"
              onClick={handleSave}
            >
              Save
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddUser;
