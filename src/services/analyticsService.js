import api from "./api";

const analyticsService = {
  getFootfall: async (payload) => {
    const response = await api.post("/api/analytics/footfall", payload);
    return response.data;
  },

  getDwell: async (payload) => {
    const response = await api.post("/api/analytics/dwell", payload);
    return response.data;
  },

  getOccupancy: async (payload) => {
    const response = await api.post("/api/analytics/occupancy", payload);
    return response.data;
  },

  getDemographics: async (payload) => {
    const response = await api.post("/api/analytics/demographics", payload);
    return response.data;
  },
};

export default analyticsService;
