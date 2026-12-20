export const FILE_BASE = import.meta.env.VITE_API_URL.replace("/api", "");
import axios from "axios";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

// attach the token to every request automatically
api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user?.token) config.headers.Authorization = `Bearer ${user.token}`;
  return config;
});

export default api;