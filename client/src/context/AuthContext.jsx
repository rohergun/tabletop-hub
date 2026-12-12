import {createContext, useContext, useEffect, useState} from "react";

const AuthContext = createContext(null);

export function AuthProvider({children}) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadUser() {
            try {
                const res = await fetch("/v1/api/users/me");
                if (res.ok) {
                    setUser(await res.json());
                }
                // 401, not logged in
            }
            catch {
                // server unreachable
            }
            finally {
                setLoading(false);
            }
        }
        loadUser();
    }, []);

    async function logoutClient() {
        try {
            await fetch("/v1/api/auth/logout", {method:"POST"});
        }
        catch {
            // server unreachable
        }
        finally {
            setUser(null);
        }
    }

    return (
        <AuthContext.Provider value={{user, setUser, loading, logoutClient}}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}