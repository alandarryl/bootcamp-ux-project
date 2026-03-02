"use client"
import { useRouter } from "next/navigation"

export default function Intro() {
  const router = useRouter()

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-600 to-purple-600 text-white">
      
      <h1 className="text-5xl font-bold mb-6 animate-fadeIn">
        LearnFlow 🚀
      </h1>

      <p className="text-lg mb-8 max-w-md text-center">
        Improve your skills with interactive quizzes,
        track your progress, and level up your knowledge.
      </p>

      <button
        onClick={() => router.push("/login")}
        className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
      >
        Get Started
      </button>
    </div>
  )
}