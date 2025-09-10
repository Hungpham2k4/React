import React from "react";
import TodoItem from "./TodoItem";

function TodoList() {
  return (
    <div className="listTodo">
      <TodoItem/>
      <p>
        Công việc đã hoàn thành: <strong>0/4</strong>
      </p>
    </div>
  );
}

export default TodoList;
