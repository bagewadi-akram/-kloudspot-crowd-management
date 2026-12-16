import api from "./api";

const siteService = {
  getSites: async () => {
    const response = await api.get("/api/sites");
    return response.data;
  },
};

export default siteService;
