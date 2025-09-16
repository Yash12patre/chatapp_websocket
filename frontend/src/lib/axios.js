import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: "http://localhost:3001/api", // Correct backend URL
    withCredentials: true, // Include credentials (cookies)
});