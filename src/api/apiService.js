import axios from "axios";

const BASE_URL = "https://aapsuj.accevate.co";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const POST_API = async (url, payload = {}, token = "") => {
  try {
    const response = await api.post(url, payload, {
      headers: token
        ? {
            Authorization: `Bearer ${token}`,
          }
        : {},
    });

    return response.data;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Something went wrong";

    throw new Error(message);
  }
};

export const GET_API = async (url, token = "") => {
  try {
    const response = await api.get(url, {
      headers: token
        ? {
            Authorization: `Bearer ${token}`,
          }
        : {},
    });

    return response.data;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Something went wrong";

    throw new Error(message);
  }
};
