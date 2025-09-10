import React from "react";
import "../assets/style.css";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

function TodoApp() {
  return (
    <>
      <h1>Danh Sách Công Việc</h1>
      <TodoForm />
      <TodoList />
    </>
  );
}

export default TodoApp;
