import React, { useState } from 'react';

function ToDoItem({ todo, onDelete, onToggle, onEdit }) {
  const [isEditing, setEditing] = useState(false);
  const [editInput, setEditInput] = useState(todo.text);

  const handleEdit = () => {
    onEdit(todo.id, editInput);
    setEditing(false);
  };

  return (
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      {isEditing ? (
        <>
          <input
            value={editInput}
            onChange={e => setEditInput(e.target.value)}
            type="text"
          />
          <button onClick={handleEdit} className="edit-btn">Save</button>
        </>
      ) : (
        <>
          <span
            className={todo.completed ? 'line-through' : ''}
            onDoubleClick={() => setEditing(true)}
          >
            {todo.text}
          </span>
          <button onClick={() => setEditing(true)} className="edit-btn">Edit</button>
        </>
      )}
      <button onClick={() => onDelete(todo.id)} className="delete-btn">Delete</button>
    </li>
  );
}

export default ToDoItem;
