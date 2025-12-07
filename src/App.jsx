import "./App.css";
import FlashCard from "./components/FlashCard";
import FlashCardForm from "./components/FlashCardForm";
import { useState } from "react";
import { Plus } from "lucide-react";

function App() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [flashcards, setFlashCards] = useState([]);

  function addFlashCard(card) {
    const newId = flashcards.length;
    setFlashCards((prev) => [...prev, { id: newId, ...card }]);
  }

  function deleteFlashCard(id) {
    setFlashCards((prev) => prev.filter((card) => card.id !== id));
  }

  function toggleModal() {
    setShowAddModal((prev) => !prev);
  }

  return (
    <>
      <nav>
        <h1 className="nav-title">FlashCard</h1>
        <button id="add-button" onClick={toggleModal}>
          <Plus />
        </button>
      </nav>
      <div>
        <FlashCardForm showModal={showAddModal} onClose={toggleModal} onAddFlashCard={addFlashCard} />
        <div className="flashcard-container">
          {flashcards.map((item) => {
            return (
              <FlashCard id={item.id} question={item.question} answer={item.answer} onDelete={deleteFlashCard} key={item.id} />
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;