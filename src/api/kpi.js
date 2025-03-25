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
export const fetchMachineUptime = async (siteId, downtime) => { // downtime : true is downtime, false is uptime
  try {
    const params = { siteId, downtime };
    const response = await apiClient.get("/kpi/uptime", { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching machine uptime/downtime:", error);
    throw error;
  }
};

export const fetchSiteProduction = async () => {
  try {

    const response = await apiClient.get("/kpi/sites");
    return response.data;
  } catch (error) {
    console.error("Error fetching site indicators:", error);
    throw error;
  }
};
export const fetchBestSites = async () => {
  try {

    const response = await apiClient.get("/kpi/bestSites");
    return response.data;
  } catch (error) {
    console.error("Error fetching best sites:", error);
    throw error;
  }
};
// vind de beste machines, true is units produced, false is scrap
export const fetchBestMachines = async (siteId, scrapOrUnits) => {
  try {
    const params = { siteId, scrapOrUnits };
    const response = await apiClient.get("/kpi/bestMachines", { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching machine indicators:", error);
    throw error;
  }
};
export const fetchBestOrWorstMachinesUptime = async (siteId, downtime) => {// downtime : true is downtime, false is uptime
  try {
    const params = { siteId, downtime };
    const response = await apiClient.get("/kpi/bestMachinesByUptime", { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching machine uptime :", error);
    throw error;
  }
};
