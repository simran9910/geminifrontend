import { API_CONFIG } from "./config";

interface LoginParams {
    email: string;
    password: string;
}

interface SignupParams {
    username: string;
    mobile_number: string;
    email: string;
    password: string;
}

export const authService = {
    login: async (credentials: LoginParams) => {
        console.log("Attempting Login with URL:", `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.LOGIN}`);
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.LOGIN}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(credentials),
            });
            console.log("Login Response Status:", response.status);
            const data = await response.json();
            console.log("Login Response Data:", data);
            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }
            return data;
        } catch (error: any) {
            console.error("Login Error:", error);
            throw error;
        }
    },

    signup: async (userData: SignupParams) => {
        console.log("Attempting Signup with URL:", `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SIGNUP}`);
        console.log("Signup Payload:", userData);
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SIGNUP}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(userData),
            });
            console.log("Signup Response Status:", response.status);
            const data = await response.json();
            console.log("Signup Response Data:", data);

            if (!response.ok) {
                throw new Error(data.message || "Signup failed");
            }
            return data;
        } catch (error: any) {
            console.error("Signup Error:", error);
            // alert(`Signup Debug Error: ${error.message}`); // Uncomment if you want user to see raw errors
            throw error;
        }
    },

    // Placeholder for Forgot Password
    forgotPassword: async (email: string) => {
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.FORGOT_PASSWORD}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email }),
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Failed to send OTP");
            }
            return data;
        } catch (error: any) {
            throw error;
        }
    },

    // Verify OTP with Session Token
    verifyOtp: async (email: string, otp: string, session_token: string) => {
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.VERIFY_OTP}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-Session-Token": session_token,
                },
                body: JSON.stringify({ email, otp }),
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Invalid OTP");
            }
            return data;
        } catch (error: any) {
            throw error;
        }
    },

    // Reset Password with Session Token
    resetPassword: async (password: string, email: string, session_token: string) => {
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.RESET_PASSWORD}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-Session-Token": session_token,
                },
                body: JSON.stringify({ email, new_password: password }),
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Failed to reset password");
            }
            return data;
        } catch (error: any) {
            throw error;
        }
    },
};
