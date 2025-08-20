import axios from "axios";


export const url = `${import.meta.env.VITE_API_URL}`;
const url1 = "http://localhost:8080";
export const apiBaseUrl = url1;

const api = axios.create({
    baseURL:apiBaseUrl,
    headers: {
        "Content-Type":"application/json"
    }
})

export const YOUR_SECRET_KEY = "T-NdEIFelLV9GDU6QlGE_12W7RDm=PR8";

api.interceptors.request.use(
    (config) => {
        return config;
    },
    (error) => {
        console.error('Request error: ', error);
        return Promise.reject(error);
    }
);


api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        console.error('Response error: ', error);

        if (error.response && error.response.status === 429) {
            console.warn('Rate limit exceeded. Retrying...');
        }

        return Promise.reject(error);
    }
);


export default api;