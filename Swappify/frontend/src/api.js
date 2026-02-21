import axios from "axios";

const envUrl = import.meta.env.VITE_API_URL;
const defaultUrl = "http://127.0.0.1:8000/api";
const baseURL = envUrl && envUrl.length > 0 ? envUrl : defaultUrl;

const API = axios.create({
  baseURL,
});

// Automatically attach token
API.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;
