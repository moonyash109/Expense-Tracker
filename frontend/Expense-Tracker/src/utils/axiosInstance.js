import axios from "axios";
import { BASE_URL } from "./ApiPath";

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
    },

});

// request interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        const accesstoken = localStorage.getItem("token");
        if (accesstoken) {
            config.headers.Authorization = `Bearer ${accesstoken}`;

        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// response interceptor
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response) {
            if (error.response.status === 401) {
                // redirect to login page
                window.location.href = "/login";
            }
            else if (error.response.status === 500) {
                console.error("Server Error .. please try again later");
            }
        }
        // handle common error

        else if (error.code === "ECONNABORTED") {
            console.error("Request Timeout. please try again later")
        }
        return Promise.reject(error);
    }
);
export default axiosInstance;