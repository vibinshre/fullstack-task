import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token to every request if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const registerUser = (data) => api.post("/auth/register", data);
export const loginUser = (data) => api.post("/auth/login", data);

// Templates
export const getTemplates = (params) => api.get("/templates", { params });
export const getTemplateById = (id) => api.get(`/templates/${id}`);
export const getCategories = () => api.get("/templates/categories/all");

// Favorites
export const getFavorites = () => api.get("/favorites");
export const toggleFavorite = (templateId) => api.post(`/favorites/${templateId}`);

export default api;
