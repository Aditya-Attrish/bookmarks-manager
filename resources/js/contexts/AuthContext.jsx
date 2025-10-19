import { createContext, useContext, useState, useEffect } from "react";
import apiService from "../services/apiService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("access_token");
        if (token) {
            setIsAuthenticated(true);
        }
    }, []);

    const login = (token) => {
        localStorage.setItem("access_token", token);
        setIsAuthenticated(true);
    };

    const logout = async () => {
        if (!window.confirm("Are you sure you want to logout?")) {
            return;
        }

        try {
            const response = await apiService.get("users/logout");
            if (response.status === 200) {
                localStorage.removeItem("access_token");
                setIsAuthenticated(false);
            }
        } catch (error) {
            console.error(error);
        }
    }
    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);