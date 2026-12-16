import api from "./api";

const entriesService = {
  getEntries: async (payload) => {
    const response = await api.post("/api/analytics/entry-exit", payload);
    return response.data;
  },
};

export default entriesService;