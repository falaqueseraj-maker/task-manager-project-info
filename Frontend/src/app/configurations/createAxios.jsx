import axios from "axios";

export const createAxios = axios.create({
    baseURL: "https://localhost:7092/api"
})

export const createAxiosWithToken = (token) => axios.create({
    baseURL: "https://localhost:7092/api",
    headers: {
        Authorization: `Bearer ${token}`,
    }
})
