import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isTokenExpired } from "../utils/authUtils";
import { jwtDecode } from "jwt-decode";
import { toast } from "react-toastify";
import { getUserData } from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [userData, setUserData] = useState({});
    const [isDemoAccount, setIsDemoAccount] = useState(false);
    
    const isLoggedIn = !!(token && !isTokenExpired(token));
    const navigate = useNavigate();

    const login = (data) => {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        setUserData(data.userData);
        navigate("/");
    }

    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
        setUserData({});
        setIsDemoAccount(false);
        navigate("/welcome");
    };

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token || isTokenExpired(token)) {
            localStorage.removeItem("token");
            setToken(null);
            return;
        }

        // Fetch userData if it's empty (e.g. page refresh)
        if (Object.keys(userData).length === 0) {
            getUserData()
                .then((data) => setUserData(data))
                .catch((error) => console.error(error));
        }

        // Schedule auto-logout timer and set/restore demo status
        const decoded = jwtDecode(token);

        if(Number(decoded.userId) === 57){
            setIsDemoAccount(true);
        }

        const timeUntilExpiry = decoded.exp * 1000 - Date.now();

        const timeout = setTimeout(() => {
            logout();
            toast.info("Session expired. Please log in again.");
        }, timeUntilExpiry);

        return () => clearTimeout(timeout);

    },[token]);

    return (
        <AuthContext.Provider value={{
            isLoggedIn,
            userData,
            isDemoAccount,
            login,
            logout,
            setUserData
        }}>
            {children}
        </AuthContext.Provider>
    );
}