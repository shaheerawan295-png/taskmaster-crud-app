import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, removeTodo, updateTodo } from './features/todo/todoSlice';
import { MdDelete, MdEdit } from 'react-icons/md';
import './App.css';

function App() {
  const [input, setInput] = useState('');
  const [editingTodo, setEditingTodo] = useState(null);
  const [editText, setEditText] = useState('');
  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    dispatch(addTodo(input));
    setInput('');
  };

  const startEdit = (todo) => {
    setEditingTodo(todo);
    setEditText(todo.text);
  };

  const saveEdit = (e) => {
    e.preventDefault();
    if (!editText.trim()) return;
    dispatch(updateTodo({ id: editingTodo.id, text: editText }));
    setEditingTodo(null);
    setEditText('');
  };

  return (
    <div className="app">
      <div className="header">
        <div className="logo">💎</div>
        <h1 className="app-title">TaskMaster Elite</h1>
        <p className="subtitle">Professional task management with full CRUD</p>
      </div>

      <form onSubmit={addTodoHandler} className="add-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          className="todo-input"
        />
        <button type="submit" className="add-btn">
          + Add Task
        </button>
      </form>

      {editingTodo && (
        <div className="update-form">
          <h3 className="section-title">✏️ Edit Task</h3>
          <form onSubmit={saveEdit} style={{ display: 'flex', gap: '10px' }}>
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="todo-input"
              autoFocus
            />
            <button type="submit" className="save-btn">
              💾 Save
            </button>
            <button
              type="button"
              onClick={() => setEditingTodo(null)}
              className="cancel-btn"
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      <h2 className="section-title">📋 Your Tasks ({todos.length})</h2>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <span className="todo-text">{todo.text}</span>
            <button
              className="action-btn edit-btn"
              onClick={() => startEdit(todo)}
            >
              <MdEdit /> Edit
            </button>
            <button
              className="action-btn delete-btn"
              onClick={() => dispatch(removeTodo(todo.id))}
            >
              <MdDelete /> Delete
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">💎</div>
          <p>No tasks yet. Add your first task above!</p>
        </div>
      )}
    </div>
  );
}

export default App;