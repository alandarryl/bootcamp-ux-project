"use client"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function Home() {
    const router = useRouter()
    const [email, setEmail] = useState("")

    function handleLogin() {
        if(email !== "") {
        router.push("/dashboard")
        }
    }

    return (
        <div className="flex h-screen items-center justify-center bg-blue-50">
        <div className="bg-white p-8 rounded-xl shadow-lg">
            <h1 className="text-2xl font-bold mb-4">LearnApp</h1>
            <input
            type="text"
            placeholder="Email"
            className="border p-2 w-full mb-4"
            onChange={(e) => setEmail(e.target.value)}
            />
            <button
            onClick={handleLogin}
            className="bg-blue-500 text-white px-4 py-2 rounded"
            >
            Se connecter
            </button>
        </div>
        </div>
    )
}