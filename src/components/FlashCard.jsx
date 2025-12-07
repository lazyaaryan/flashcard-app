import { Trash2 } from "lucide-react";
import "../styles/FlashCard.css";

function FlashCard({ id, question, answer, onDelete }) {
    function handleDelete() {
        onDelete(id);
    }

    return (
        <div className="flashcard-box">
            <button className="delete-btn" onClick={handleDelete}>
                <Trash2 size={18} strokeWidth={2.5} />
            </button>

            <div className="flashcard">
                <div className="question">
                    <p>{question}</p>
                </div>
                <div className="answer">
                    <p>{answer}</p>
                </div>
            </div>
        </div>
    );
}

export default FlashCard;