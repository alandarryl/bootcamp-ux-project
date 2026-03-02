"use client"
import { createContext, useState } from "react"

export const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)

    function login(email) {
        setUser({ email, xp: 120, level: "Beginner" })
    }

    return (
        <AuthContext.Provider value={{ user, login }}>
        {children}
        </AuthContext.Provider>
    )
}