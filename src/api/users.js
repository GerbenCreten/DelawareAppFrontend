import apiClient from "./axiosInstance";

export async function fetchResponsibleUsers() {
  const response = await apiClient.get("/users/responsible");
  return response.data.items;
}
export async function fetchPersonalUser(){
  const response = await apiClient.get("/users/me");
  return response.data.items;
}