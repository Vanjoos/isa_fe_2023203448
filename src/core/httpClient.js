import axios from "axios";

export const Axios = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 300000,
  headers: {
    "Content-Type": "application/json",
  },
});

Axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const get = async (url, params) => {
  return await Axios.get(url, { params });
};

export const post = async (url, params) => {
  return await Axios.post(url, params);
};

export const put = async (url, params) => {
  try {
    const response = await Axios.put(url, params);
    return response.data;
  } catch (error) {
    console.error("Axios PUT error:", error.message);
    if (error.response) {
      console.error("Response data:", error.response.data);
      console.error("Response status:", error.response.status);
    }
    throw error;
  }
};

export const patch = async (url, params) => {
  try {
    const response = await Axios.patch(url, params);
    return response.data;
  } catch (error) {
    console.error("Axios PATCH error:", error.message);
    throw error;
  }
};

export const del = async (url) => {
  try {
    const response = await Axios.delete(url);
    return response.data;
  } catch (error) {
    console.error("Axios DELETE error:", error.message);
    throw error;
  }
};
