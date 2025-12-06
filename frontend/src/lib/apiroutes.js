import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

export const GET = (url) => {
    return axios.get(API_BASE_URL + url);
};

export const POST = (url, data) => {
    return axios.post(API_BASE_URL + url, data);
};

export const PUT = (url, data) => {
    return axios.put(API_BASE_URL + url, data);
};

export const DELETE = (url) => {
    return axios.delete(API_BASE_URL + url);
};