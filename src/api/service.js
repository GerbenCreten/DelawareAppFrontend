import apiClient from "./axiosInstance";

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:9000/api';

export const createService = async (serviceData) => {
  try {
    // Create FormData for file upload
    const formData = new FormData();
    Object.keys(serviceData).forEach(key => {
      if (key === 'report' && serviceData[key]) {
        formData.append('report', serviceData[key]);
      } else {
        formData.append(key, serviceData[key]);
      }
    });

    const response = await apiClient.post(`${API_URL}/services`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Error creating service');
  }
};

export const getServiceById = async (serviceId) => {
  try {
    const response = await apiClient.get(`${API_URL}/services/${serviceId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Error fetching service');
  }
};

export const getServicesByMachine = async (machineId) => {
  try {
    const response = await apiClient.get(`${API_URL}/services/machine/${machineId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Error fetching services');
  }
};