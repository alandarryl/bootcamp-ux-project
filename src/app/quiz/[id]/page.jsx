import { quizzes } from "@/data/quizzes"

export default function QuizPage({ params }) {
    const quiz = quizzes.find(q => q.id == params.id)

    return (
        <div>
        <h1>{quiz.title}</h1>
        {/* afficher les questions */}
        </div>
    )
}