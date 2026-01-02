import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// User
export const login = (data) => api.post("/api/user/login", data);
export const register = (data) => api.post("/api/user/register", data);
export const getUserData = () => api.get("/api/user");
export const logout = () => api.post("/api/user/logout");

// Table
export const addTable = (data) => api.post("/api/table/", data);
export const getTables = () => api.get("/api/table");
export const updateTable = ({ tableid, ...tableData }) =>
  api.put(`/api/table/${tableid}`, tableData);

// Payment
export const createOrderPaymob = (data) =>
  api.post("api/payment/create-order", data);

// Order
export const addOrder = (data) => api.post("/api/order", data);
export const getOrders = () => api.get("/api/order");
export const updateOrderStatus = ({ orderid, orderStatus }) =>
  api.put(`/api/order/${orderid}`, { orderStatus });
