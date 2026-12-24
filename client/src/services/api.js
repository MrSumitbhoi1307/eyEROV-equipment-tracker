import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api"
});

api.interceptors. request.use(
    (config) => {
        const token = sessionStorage.getItem("token");
         
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;

        }
        return config;
    },
    (error) => {
    return Promise.reject(error);
}
);

export const getEquipment = async () => {
    return api.get("/equipment");
};

export const addEquipment = async (equipment) => {
    return api.post("/equipment", equipment);
};

export const updateEquipment = async (id, equipment) => {
    return api.put(`/equipment/${id}`,equipment);
};

export const deleteEquipment = async (id) => {
    return api.delete(`/equipment/${id}`);
};