import apiClient from "./axiosInstance";

export async function fetchResponsibleUsers() {
  const response = await apiClient.get("/users/responsible");
  return response.data.items;
}

export async function fetchTechnicians() {
  const response = await apiClient.get("/users/technicians");
  return response.data.items;
}
