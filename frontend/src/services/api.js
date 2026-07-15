import axios from "axios";

const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5001";

const api = axios.create({ baseURL: `${BASE_URL}/api` });

export const analyzeWaste = (item) =>
  api.post("/analyze-waste", { item }).then((r) => r.data);

export const saveHistory = (userId, result) =>
  api.post("/save-history", { user_id: userId, result }).then((r) => r.data);

export const getHistory = (userId, limit = 50) =>
  api.get("/get-history", { params: { user_id: userId, limit } }).then((r) => r.data);

export const getDashboardData = (userId) =>
  api.get("/dashboard-data", { params: { user_id: userId } }).then((r) => r.data);

export const getCenters = (wasteType) =>
  api.get("/get-centers", { params: wasteType ? { waste_type: wasteType } : {} }).then((r) => r.data);

export default api;
