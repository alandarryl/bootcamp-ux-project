import { quizzes } from "@/app/data/quizzes"

export default async function QuizPage({ params }) {

    const {id} = await params

    const quiz = quizzes.find(
        (q) => q.id === Number(id)
    )

    console.log(quizzes)

    if(!quiz){
        return <div>Quiz not found</div>
    }

    return (
        <div>
        <h1>{quiz.title}</h1>
        {/* afficher les questions */}
        </div>
    )
}