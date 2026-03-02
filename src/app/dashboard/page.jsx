import Link from "next/link"

export default function Dashboard() {
    return (
        <div className="p-8">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

        <div className="grid grid-cols-3 gap-4">
            <Link href="/profile" className="card">Profil</Link>
            <Link href="/quiz" className="card">Quiz</Link>
            <Link href="/results" className="card">Stats</Link>
        </div>
        </div>
    )
}