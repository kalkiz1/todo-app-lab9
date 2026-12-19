
import { useState } from "react";

export default function TodoForm({ onAdd }) {
    const [text, setText] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (!text.trim()) return;

        onAdd(text.trim());
        setText("");
    }

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Что нужно сделать?"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <button type="submit" disabled={!text.trim()}>
                + Добавить
            </button>
        </form>
    );
}
