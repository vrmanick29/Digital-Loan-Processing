import axios from "axios";

const BASE_URL = "http://localhost:8080/api/users";

const registerUser = (user) => {
    return axios.post(BASE_URL, user);
};

const loginUser = (login) => {
    return axios.post(`${BASE_URL}/login`, login);
};

export default {
    registerUser,
    loginUser
};