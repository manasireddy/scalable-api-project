import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/v1",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const extractError = (err) => {
  if (!err.response?.data?.detail) return "Something went wrong";

  const detail = err.response.data.detail;

  if (Array.isArray(detail)) {
    return detail.map(e => e.msg).join(", ");
  }

  return detail;
};

export default API;

