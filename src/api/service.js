import apiClient from "./axiosInstance";

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:9000/api';

export const createService = async (serviceData) => {
  try {
    const response = await apiClient.post('/services', serviceData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to create service');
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

export const updateService = async (serviceId, serviceData) => {
  const response = await apiClient.put(`/services/${serviceId}`, serviceData);
  return response.data;
};