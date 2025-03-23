import apiClient from "./axiosInstance";

export const createService = async (formData) => {
  try {
    const response = await apiClient.post("/services", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error creating service:", error);
    throw error;
  }
};

export const updateService = async (id, formData) => {
  try {
    const response = await apiClient.put(`/services/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error updating service:", error);
    throw error;
  }
};

export const fetchServicesByMachineId = async (machineId) => {
  if (!machineId) throw new Error("Machine ID is required");
  const response = await apiClient.get(`/services?machineId=${machineId}`);
  return response.data;
};

export const fetchServiceById = async (serviceId) => {
  const response = await apiClient.get(`/services/${serviceId}`);
  return response.data;
};

// export const fetchReportFile = async (serviceId) => {
//   try {
//     const response = await apiClient.get(`/services/report/${serviceId}`, {
//       responseType: "blob", // Ensure the response is treated as binary data
//     });

//     // Create a downloadable URL for the PDF
//     const url = window.URL.createObjectURL(new Blob([response.data], { type: "application/pdf" }));
//     return url;
//   } catch (error) {
//     console.error("Error fetching report file:", error);
//     throw error;
//   }
// };