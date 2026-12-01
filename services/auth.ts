import api from "./api";

import type {
    AuthResponse,
    LoginData,
    SignupData
} from "../types/auth";

// Signup function
export const signupUser = async (userData: SignupData) => {
    const response = await api.post(
        "/users/register",
        userData
    );

    return response.data as AuthResponse;
};

// Login function
export const loginUser = async (loginData: LoginData) => {
    const response = await api.post(
        "/users/login",
        loginData
    );

    const token = response.data.token;

    if (typeof window !== 'undefined' && token) {
        localStorage.setItem('token', token);
    }

    return response.data as AuthResponse;
};

// Logout function
export const logoutUser = () => {
    if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
    }
};