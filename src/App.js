import logo from "./logo.svg";
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("TODOS_DATA");

    if (savedTodos) {
      try {
        return JSON.parse(savedTodos);
      } catch (e) {
        console.error("Failed to parse todos from localStorage", e);
        return [];
      }
    }
    return [];
  });

  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    localStorage.setItem("TODOS_DATA", JSON.stringify(todos));
  }, [todos]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTodo = newTodo.trim();

    if (!trimmedTodo) return;

    const isDuplicate = todos.some(
      (todo) => todo.text.toLowerCase() === trimmedTodo.toLowerCase(),
    );

    if (isDuplicate) {
      alert("Task already exists!");
      setNewTodo("");
      return;
    }

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: newTodo,
        completed: false,
        isEditing: false,
        editText: newTodo,
      },
    ]);
    setNewTodo("");
  };

  // const addTodo = () => {
  //   if (newTodo.trim()) {
  //     setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }]);
  //     setNewTodo("");
  //   }
  // };

  // const editTodo = (id) => {
  //   setTodos(todos.id);
  // };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?",
    );
    if (confirmDelete) {
      setTodos(todos.filter((t) => t.id !== id));
    }
  };

  const handleEditClick = (id) => {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            isEditing: !todo.isEditing,
            editText: todo.text,
          };
        }
        return todo;
      }),
    );
  };

  const handleEditTextChange = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, editText: newText } : todo,
      ),
    );
  };

  const handleSaveEdit = (id) => {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            text: todo.editText.trim() || todo.text,
            isEditing: false,
          };
        }
        return todo;
      }),
    );
  };

  const totalTasks = todos.length;
  const totalCompleted = todos.filter((todo) => todo.completed).length;

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} width={100} className="App-logo " alt="logo" />
        <h1>React Todo App</h1>

        <form onSubmit={handleSubmit}>
          <input
            id="new-todo"
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a new Task"
          />
          <button
            type="submit"
            // onClick={addTodo}
          >
            Add
          </button>
        </form>

        <div>
          <h2>My Todo List</h2>
          <div style={{ marginBottom: "15px", fontSize: "16px" }}>
            <p style={{ margin: "5px 0" }}>Total Tasks: {totalTasks}</p>
            <p style={{ margin: "5px 0" }}>Total Completed: {totalCompleted}</p>
          </div>

          <ul>
            {todos.map((todo) => {
              const isChanged = todo.editText !== todo.text;
              return (
                <li key={todo.id}>
                  {todo.isEditing ? (
                    <input
                      type="text"
                      value={todo.editText}
                      onChange={(e) =>
                        handleEditTextChange(todo.id, e.target.value)
                      }
                      style={{
                        flexGrow: 1,
                        fontSize: "16px",
                        padding: "4x",
                      }}
                    />
                  ) : (
                    <span
                      onClick={() => toggleTodo(todo.id)}
                      style={{ cursor: "pointer", flexGrow: 1 }}
                      className={todo.completed ? "completed" : ""}
                    >
                      • {todo.text}
                    </span>
                  )}
                  {todo.isEditing ? (
                    isChanged ? (
                      <button onClick={() => handleSaveEdit(todo.id)}>
                        Save
                      </button>
                    ) : (
                      <button onClick={() => handleEditClick(todo.id)}>
                        Cancel
                      </button>
                    )
                  ) : (
                    <button onClick={() => handleEditClick(todo.id)}>
                      Edit
                    </button>
                  )}
                  <button
                    onClick={
                      // alert("Are you sure want to delete?")
                      () => deleteTodo(todo.id)
                    }
                  >
                    Delete
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </header>
    </div>
  );
}

export default App;
