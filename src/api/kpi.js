import apiClient from "./axiosInstance";

export const fetchMachineProduction = async (siteId, scrapOrUnits) => {
  try {
    const params = { siteId, scrapOrUnits };
    const response = await apiClient.get("/kpi", { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching machine indicators:", error);
    throw error;
  }
};