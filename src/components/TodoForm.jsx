import { useState, useRef } from "react";
import { MAX_TODO_LENGTH, validateTodoTitle } from "../utils/todoValidation.js";

export default function TodoForm({ onAdd }) {
  const inputRef = useRef(null);
  const [text, setText] = useState("");
  const [touched, setTouched] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const error = validateTodoTitle(text);
  const isTooLong = text.length > MAX_TODO_LENGTH;
  const isNearLimit = text.length >= MAX_TODO_LENGTH - 15 && !isTooLong;
  const showError = Boolean(error) && (isTooLong || touched || hasSubmitted);

  function handleSubmit(e) {
    e.preventDefault();
    if (error) {
      setHasSubmitted(true);
      inputRef.current?.focus();
      return;
    }
    onAdd(text.trim());
    setText("");
    setTouched(false);
    setHasSubmitted(false);
  }

  return (
    <form className="todo-form-wrapper" onSubmit={handleSubmit} noValidate>
      <div className="todo-form">
        <input ref={inputRef} type="text" placeholder="Что нужно сделать?" value={text}
          className={showError ? "is-invalid" : ""}
          onChange={(e) => setText(e.target.value)} onBlur={() => setTouched(true)}
          aria-label="Текст новой задачи" aria-invalid={showError}
          aria-describedby={showError ? "todo-form-error todo-form-counter" : "todo-form-counter"} />
        <button type="submit" disabled={isTooLong}>+ Добавить</button>
      </div>
      <div className="todo-form-meta">
        {showError && <p id="todo-form-error" className="form-error" role="alert">{error}</p>}
        <span id="todo-form-counter" className={`char-counter ${isTooLong ? "is-over" : isNearLimit ? "is-near" : ""}`}>
          {text.length} / {MAX_TODO_LENGTH}
        </span>
      </div>
    </form>
  );
}
