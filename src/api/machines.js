import apiClient from "./axiosInstance";

export const fetchMachines = async (siteId, orderBy, orderDirection, page = 1, searchTerm) => {
  try {
    const params = { siteId, page };
    if (orderBy) params.orderBy = orderBy;
    if (orderDirection && (orderDirection === "asc" || orderDirection === "desc")) {
      params.orderDirection = orderDirection;
    }
    if (searchTerm && searchTerm.trim() !== "") {
      console.log("searchTerm", searchTerm);
      params.name = searchTerm;
    }

    const response = await apiClient.get("/machines/search", { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching machines:", error);
    throw error;
  }
};

export const fetchMachineById = async (machineId) => {
  try {
    const response = await apiClient.get(`/machines/${machineId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching machine by id:", error);
    throw error;
  }
};

export const createMachine = async (machineData) => {
  try {
    const response = await apiClient.post("/machines", machineData);
    return response.data;
  } catch (error) {
    console.error("Error creating machine:", error);
    throw error;
  }
};

export const updateMachine = async (machineId, machineData) => {
  try {
    const response = await apiClient.put(`/machines/${machineId}`, machineData);
    return response.data;
  } catch (error) {
    console.error("Error updating machine:", error);
    throw error;
  }
};

export const updateMachineStatus = async (machineId, status) => {
  try {
    const response = await apiClient.patch(`/machines/${machineId}/status`, { status });
    return response.data;
  } catch (error) {
    console.error("Error updating machine status:", error);
    throw error;
  }
};

export const deleteMachine = async (machineId) => {
  try {
    const response = await apiClient.delete(`/machines/${machineId}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting machine:", error);
    throw error;
  }
};

export const fetchLocations = async (siteId) => {
  try {
    const response = await apiClient.get("/machines/locations", {
      params: { siteId },
    });
    return response.data; 
  } catch (error) {
    console.error("Error fetching locations:", error);
    throw error;
  }
};
