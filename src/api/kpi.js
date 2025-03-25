import apiClient from "./axiosInstance";

export const fetchMachineProduction = async (siteId) => {
  try {
    const params = { siteId };
    const response = await apiClient.get("/kpi", { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching machine indicators:", error);
    throw error;
  }
};