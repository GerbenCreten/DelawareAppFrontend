import apiClient from "./axiosInstance";

export const fetchSites = () => {
  return apiClient.get("/sites").then((response) => response.data.items);
};

export const createSite = (newSiteData) => {
  return apiClient.post("/sites", newSiteData).then((res) => res.data);
};

export const updateSite = (id, updatedSiteData) => {
  return apiClient.put(`/sites/${id}`, updatedSiteData).then((res) => res.data);
};

export const deleteSite = (id) => {
  return apiClient.delete(`/sites/${id}`).then((res) => res.data);
};

export const fetchLocations = () => {
  return apiClient.get("/sites/locations").then((response) => response.data.items);
};