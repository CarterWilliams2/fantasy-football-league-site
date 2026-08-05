import { createContext, useContext } from "react";

const AuthContext = createContext(null);

const mockUser = {
    name: 'Carter',
    isAdmin: true,
    team: 1,
};

export function AuthProvider({ children }) {
    return (
        <AuthContext.Provider value={mockUser}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}