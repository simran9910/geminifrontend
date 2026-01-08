import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { authService } from "../services/authService";

interface User {
    email: string;
    name?: string;
    // Add other user properties as needed
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (userData: any) => void;
    logout: () => void;
    loading: boolean;
    isAuthModalOpen: boolean;
    setIsAuthModalOpen: (isOpen: boolean) => void;
    authState: {
        step: string;
        email: string;
        password: string;
        fullName?: string;
        mobile?: string;
        confirmPassword?: string;
        otp?: string;
        newPassword?: string;
        confirmNewPassword?: string;
    };
    setAuthState: (state: any) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for saved token/user on mount
        const savedToken = localStorage.getItem("authToken");
        const savedUser = localStorage.getItem("authUser");

        if (savedToken) {
            setToken(savedToken);
        }

        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch (e) {
                console.error("Failed to parse user data", e);
            }
        }

        setLoading(false);
    }, []);

    const login = (data: any) => {
        // Expecting data to contain token and potentially user info
        // Adjust based on your actual API response structure
        const newToken = data.token || data.access_token;
        const newUser = data.user || { email: data.email }; // Fallback if user object isn't explicit

        if (newToken) {
            setToken(newToken);
            localStorage.setItem("authToken", newToken);
        }

        if (newUser) {
            setUser(newUser);
            localStorage.setItem("authUser", JSON.stringify(newUser));
        }
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem("authToken");
        localStorage.removeItem("authUser");
        // Optional: Redirect to login or home
        window.location.href = "/";
    };

    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authState, setAuthState] = useState({
        step: "login",
        email: "",
        password: "",
        fullName: "",
        mobile: "",
        confirmPassword: "",
        otp: "",
        newPassword: "",
        confirmNewPassword: "",
    });

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isAuthenticated: !!token,
                login,
                logout,
                loading,
                isAuthModalOpen,
                setIsAuthModalOpen,
                authState,
                setAuthState
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
