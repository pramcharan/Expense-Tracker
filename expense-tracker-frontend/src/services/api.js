import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

export const api = {
    register: (userData) => axios.post(`${API_URL}/auth/register`, userData),
    login: (credentials) => axios.post(`${API_URL}/auth/login`, credentials),
    getTransactions: () => axios.get(`${API_URL}/transactions`, getAuthHeaders()),
    createTransaction: (transactionData) => axios.post(`${API_URL}/transactions`, transactionData, getAuthHeaders()),
    deleteTransaction: (id) => axios.delete(`${API_URL}/transactions/${id}`, getAuthHeaders()),
    getSummary: () => axios.get(`${API_URL}/transactions/summary`, getAuthHeaders())
};