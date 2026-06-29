// import axiosInstance from "../api/axios";

// export const getUsers = (page, limit, search) => {

//     return axiosInstance.get(

//         `/users?page=${page}&limit=${limit}&search=${search}`

//     );

// };
// // 

import axiosInstance from "../api/axios";

export const getUsers = (page, limit, search) => {

    const token = localStorage.getItem("accessToken");

    return axiosInstance.get(
        `/users?page=${page}&limit=${limit}&search=${search}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
};