import axios from "axios";
const BASE_URL = 'http://localhost:5001/api/v1'

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type":"application/json"
  }
});

//Request interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if(token)
    config.headers["Authorization"] = `Bearer ${token}`;

  return config;
}, (err) => Promise.reject(err));

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized – redirecting to login...");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;