import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode
} from "react";

import axios from "axios";
import type { User } from "../types/campus-event";

import {
    getCurrentUser,
    login as loginRequest
} from "../api/auth-service";

interface AuthContextValue {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({
    children
}: {
    children: ReactNode;
}) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            setLoading(false);
            return;
        }

        let active = true;

        async function restoreSession() {
            try {
                const currentUser = await getCurrentUser();

                if (active) {
                    setUser(currentUser);
                }
            } catch (error) {
                if (
                    axios.isAxiosError(error) &&
                    error.response?.status === 401
                ) {
                    localStorage.removeItem("token");
                }

                if (active) {
                    setUser(null);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        void restoreSession();

        return () => {
            active = false;
        };
    }, []);

    async function login(email: string, password: string) {
        const result = await loginRequest({ email, password });

        localStorage.setItem("token", result.token);
        setUser(result.user);
    }

    function logout() {
        localStorage.removeItem("token");
        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const value = useContext(AuthContext);

    if (value === null) {
        throw new Error("AuthProvider bulunamadı!");
    }

    return value;
}