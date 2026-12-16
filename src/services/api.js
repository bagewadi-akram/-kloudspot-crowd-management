import axios from "axios";

const api = axios.create({
  baseURL: "https://hiring-dev.internal.kloudspot.com",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("kloudspot_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;