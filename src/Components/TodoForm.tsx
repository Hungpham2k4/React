import React, { useState, type ChangeEvent, type FormEvent } from "react";

type Todo = {
  id: number;
  taskName: string;
  completed: boolean;
};

function TodoForm() {
  const [task, setTask] = useState("");
  const [error, setError] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!task) {
      setError("Tên công việc không được để trống");
    } else {
      const newTodo: Todo = {
        id: Date.now(), 
        taskName: task,
        completed: false,
      };
      setTodos([...todos, newTodo]);
      setTask(""); 
    }
  };

  const handlechangeInput = (event: ChangeEvent<HTMLInputElement>) => {
    setTask(event.currentTarget.value);
  };

  const handleFocusInput = () => {
    if (error) setError("");
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="todo"
          id="todo"
          placeholder="Nhập tên công việc"
          value={task}
          onChange={handlechangeInput}
          onFocus={handleFocusInput}
        />
        <button>Thêm</button>
      </form>
      {error && <p className="error">{error}</p>}

        <TodoList todos={todos} />

    </>
  );
}

export default TodoForm;
