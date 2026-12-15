import axios from "axios";
export const API_ENDPOINTS = Object.freeze({
  users: "/users",
  accountData: "/myaccountdata",
});
export const EXTERNAL_API_ENDPOINTS = Object.freeze({
  products: import.meta.env.VITE_PRODUCTS_API?.trim(),
  categories: import.meta.env.VITE_CATEGORIES_API?.trim(),
});
const mockApiBaseUrl = import.meta.env.VITE_MOCK_API_URL?.trim();
if (!mockApiBaseUrl) {
  console.error("VITE_MOCK_API_URL is missing in the .env file.");
}
if (!EXTERNAL_API_ENDPOINTS.products) {
  console.error("VITE_PRODUCTS_API is missing in the .env file.");
}
if (!EXTERNAL_API_ENDPOINTS.categories) {
  console.error("VITE_CATEGORIES_API is missing in the .env file.");
}
const api = axios.create({
  baseURL: mockApiBaseUrl,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});
export const catalogApi = axios.create({
  timeout: 15000,
});
export default api;
