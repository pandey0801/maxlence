import axiosInstance from "../api/axios";

export const getProfile = () => {
    const token = localStorage.getItem("accessToken");

    return axiosInstance.get("/users/profile", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};

export const updateProfile = (data) => {
    const token = localStorage.getItem("accessToken");

    return axiosInstance.put("/users/profile", data, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};