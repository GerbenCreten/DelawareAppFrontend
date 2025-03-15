import apiClient from "./axiosInstance";

export async function fetchResponsibleUsers() {
  const response = await apiClient.get("/users/responsible");
  return response.data.items;
}
