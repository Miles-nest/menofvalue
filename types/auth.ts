export interface SignupData {
    name: string;
    email: string;
    password: string;
}

export interface LoginData {
    email: string;
    password: string;
    remember?: boolean;
}

export interface AuthResponse {
    message: string;
    token: string;
    user?: {
        id: string;
        username: string;
        email: string;
    };
}