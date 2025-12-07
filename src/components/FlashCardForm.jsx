import { X } from "lucide-react";
import { useRef } from "react";
import "../styles/FlashCardForm.css";

function FlashCardForm({ showModal, onClose, onAddFlashCard }) {
    const questionRef = useRef(null);
    const answerRef = useRef(null);

    function submitCard(e) {
        e.preventDefault();
        if (!questionRef.current.value || !answerRef.current.value) return;
        const card = { question: questionRef.current.value, answer: answerRef.current.value };
        onAddFlashCard(card);
        questionRef.current.value = "";
        answerRef.current.value = "";
    }

    return (
        <>
            {showModal && (
                <div className="modal-overlay">
                    <form className="flashcard-form" onSubmit={submitCard}>
                        <button className="close-btn" type="button" onClick={onClose}>
                            <X size={26} strokeWidth={2.5} />
                        </button>

                        <label>Question</label>
                        <input type="text" name="question" ref={questionRef} />

                        <label>Answer</label>
                        <input type="text" name="answer" ref={answerRef} />

                        <button type="submit">Add flashcard</button>
                    </form>
                </div>
            )}
        </>
    );
}

export default FlashCardForm;