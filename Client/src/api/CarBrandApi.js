// api/carBrandApi.js
import axios from "axios";

const API_BASE_URL = "http://localhost:5154/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const getCarBrands = async () => {
  const response = await api.get("/CarBrand");
  return response.data;
};
