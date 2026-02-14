import axios from "axios";

const API = "http://localhost:5000/api/inventory";

export const syncSheet = async () => {
  return axios.get(`${API}/sync`);
};

export const getAlerts = async () => {
  const res = await axios.get(`${API}/alerts`);
  return res.data;
};
