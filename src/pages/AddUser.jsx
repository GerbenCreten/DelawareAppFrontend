import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Card, CardHeader, CardContent } from "@/components/ui/card.tsx";
import { toast, Toaster } from "sonner"; // Import Toaster
import useSWRMutation from "swr/mutation";
import { post, getById, updateById } from "../api";

const AddUser = ({ onClose, userId }) => {
  const navigate = useNavigate();

  // Form fields with useState
  const [name, setName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [country, setCountry] = useState(""); // New country field
  const [place, setPlace] = useState(""); // New place field
  const [street, setStreet] = useState(""); // New street field
  const [number, setNumber] = useState(""); // New number field
  const [postcode, setPostcode] = useState(""); // New postcode field
  const [email, setEmail] = useState("");
  const [gsm, setGsm] = useState("");
  const [password, setPassword] = useState(""); // New password field
  const [role, setRole] = useState("Technician"); // Default role
  const [status, setStatus] = useState("Active"); // Default status

  const roleMapping = {
    Manager: 1,
    Responsible: 2,
    Technician: 3,
    Admin: 4,
  };
  const { trigger: saveUser, error: saveError } = useSWRMutation(
    'users',
    post,
  );
  const { trigger: updateUser, error: updateError } = useSWRMutation(
    `users/${userId}`,
    updateById,
  );

  useEffect(() => {
    if (userId) {
      // Fetch user data and populate form fields
      const fetchUserData = async () => {
        try {
          const userData = await getById(`users/${userId}`);
          setName(userData.lastname);
          setFirstName(userData.firstname);
          setBirthDate(userData.dateOfBirth.split('T')[0]);
          setCountry(userData.country);
          setPlace(userData.place);
          setStreet(userData.street);
          setNumber(userData.number);
          setPostcode(userData.postcode);
          setEmail(userData.email);
          setGsm(userData.phone);
          setRole(Object.keys(roleMapping).find(key => roleMapping[key] === userData.roleId));
          setStatus(userData.status ? "Active" : "Inactive");
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      };
      fetchUserData();
    }
  }, [userId]);

  // Save or update user function
  const handleSaveOrUpdate = async () => {
    const data = {
      firstname: firstName,
      lastname: name,
      birthDate,
      country,
      place,
      street,
      number,
      postcode,
      email,
      gsm,
      addressId: 1, // Assuming addressId is 1 for now
      roleid: roleMapping[role], // Map role name to role ID
      status: status === "Active", // Convert status to boolean
    };

    if (!userId) {
      data.password = password;
    }

    console.log("saving form with:", data);
    try {
      if (userId) {
        await updateUser(data);
        toast.success("User has been updated!");
      } else {
        await saveUser(data);
        toast.success("User has been saved!");
      }
      
      // Use onClose prop instead of navigate
      if (onClose) {
        onClose();
      } else {
        navigate(-1); // Fallback if onClose not provided
      }
    } catch (error) {
      console.error("Error saving user:", error.response?.data || error.message);
      const errorMessage = error.response?.data?.message || error.message;
      const errorDetails = error.response?.data?.details?.body || {};
      const detailedErrors = Object.values(errorDetails).join(", ");
      toast.error(`Failed to save user: ${errorMessage}. ${detailedErrors}`);
    }
  };

  return (
    <>
      <Toaster /> {/* Add Toaster component */}
      <div className="flex justify-center items-center min-h-screen">
        <Card className="max-w-lg w-full shadow-lg rounded-lg">
          {/* Form header */}
          <CardHeader className="bg-red-600 text-white p-6 rounded-t-lg text-center">
            <h1 className="text-2xl font-bold">{userId ? "Edit User" : "Add User"}</h1>
          </CardHeader>

          {/* Form content */}
          <CardContent className="p-6 space-y-4">
            {/* Name field */}
            <div className="space-y-2">
              <Label htmlFor="name">Last Name</Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter Last Name"
                required
              />
            </div>

            {/* First Name field */}
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Enter First Name"
                required
              />
            </div>

            {/* Birth Date field */}
            <div className="space-y-2">
              <Label htmlFor="birthDate">Birth Date</Label>
              <Input
                id="birthDate"
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                required
              />
            </div>

            {/* Country field */}
            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <select
                id="country"
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                required
              >
                <option value="">Select Country</option>
                <option value="Belgium">Belgium</option>
                <option value="Netherlands">Netherlands</option>
                <option value="Germany">Germany</option>
                <option value="France">France</option>
              </select>
            </div>

            {/* Place field */}
            <div className="space-y-2">
              <Label htmlFor="place">Place</Label>
              <Input
                id="place"
                type="text"
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                placeholder="Enter Place"
                required
              />
            </div>

            {/* Street field */}
            <div className="space-y-2">
              <Label htmlFor="street">Street</Label>
              <Input
                id="street"
                type="text"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="Enter Street"
                required
              />
            </div>

            {/* Number field */}
            <div className="space-y-2">
              <Label htmlFor="number">Number</Label>
              <Input
                id="number"
                type="text"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                placeholder="Enter Number"
                required
              />
            </div>

            {/* Postcode field */}
            <div className="space-y-2">
              <Label htmlFor="postcode">Postcode</Label>
              <Input
                id="postcode"
                type="text"
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                placeholder="Enter Postcode"
                required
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
                required
              />
            </div>

            {/* GSM field */}
            <div className="space-y-2">
              <Label htmlFor="gsm">GSM (Optional, required for Technician)</Label>
              <Input
                id="gsm"
                type="tel"
                value={gsm}
                onChange={(e) => setGsm(e.target.value)}
                placeholder="Enter GSM"
              />
            </div>

            {!userId && (
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Password"
                  required
                />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <select
                id="role"
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="Manager">Manager</option>
                <option value="Responsible">Responsible</option>
                <option value="Technician">Technician</option>
                <option value="Admin">Admin</option>
              </select>
            </div>

            {/* Status selection */}
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <select
                id="status"
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                required
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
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
                onClick={handleSaveOrUpdate}
              >
                {userId ? "Update" : "Save"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default AddUser;
