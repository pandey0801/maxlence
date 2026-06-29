import axiosInstance from "../api/axios";

export const login = (data) => {
    return axiosInstance.post("/auth/login", data);
};

export const register = (data) => {
    return axiosInstance.post("/auth/register", data);
};

export const logout = (refreshToken) => {
    return axiosInstance.post("/auth/logout", { refreshToken });
};

export const forgotPassword = (data) => {

    return axiosInstance.post(

        "/auth/forgot-password",

        data

    );

};

export const resetPassword = (data) => {

    return axiosInstance.post(

        "/auth/reset-password",

        data

    );

};

