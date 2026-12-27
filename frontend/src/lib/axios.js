import axios from 'axios';

export const axiosInstance = axios.create({
  baseURL: 'http://localhost:5001/api', // backend API URL
  withCredentials: true, // include cookies in requests
});