import React, { useEffect, createContext, useContext, useState } from "react";
import { ROLES } from "../constants/roles.js";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUserFromServer = async () => {
            try {
                const res = await fetch(`/api/auth/me`, { credentials: 'include' });
                if (res.ok) {
                    const data = await res.json();
                    setUser(data.user);
                    localStorage.setItem('user', JSON.stringify(data.user));
                } else {
                    const storedUser = localStorage.getItem("user");
                    if (storedUser) setUser(JSON.parse(storedUser));
                }
            } catch (e) {
                const storedUser = localStorage.getItem("user");
                if (storedUser) setUser(JSON.parse(storedUser));
            } finally {
                setLoading(false);
            }
        };
        loadUserFromServer();
    }, []);


    return (
        <UserContext.Provider value={{ user, setUser, loading }}>
            {children}
        </UserContext.Provider>

    )
};

export const useUser = () => useContext(UserContext);