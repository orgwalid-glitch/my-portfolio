import { useState, useEffect } from "react";

export default function TodoApp() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState(() => {
  const saved = localStorage.getItem("todos");
  return saved ? JSON.parse(saved) : [];
});

useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);

  function addTodo(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), title: text.trim() }]);
    setText("");
  }
  function deleteTodo(id) {
  setTodos(todos.filter((todo) => todo.id !== id));
}

  return (
    <section>
      <h2>Todo App</h2>
      <form onSubmit={addTodo}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New task"
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
  {todo.title}{" "}
  <button onClick={() => deleteTodo(todo.id)}>Delete</button>
</li>
        ))}
      </ul>
    </section>
  );
}
