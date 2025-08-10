import  { useContext, useState } from 'react';

import type { Todo } from '../types';
import { TodoContext } from '../provider/provider';

const TodoItem = ({ todo }: { todo: Todo }) => {
  const todoContext = useContext(TodoContext);
  const [Edit, setEdit] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  if (!todoContext) return null;

  const { toggleTodo, deleteTodo, editTodo } = todoContext;

  const handleEdit = () => {
    editTodo(todo.id, newText);
    setEdit(false);
  };

  return (
    <div>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />
      {Edit? (
        <>
          <input
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
          <button onClick={handleEdit}>Save</button>
        </>
      ) : (
        <>
          <span>{todo.text}</span>
          <button onClick={() => setEdit(true)}>Edit</button>
        </>
      )}
      <button onClick={() => deleteTodo(todo.id)}>Delete</button>
    </div>
  );
};

export default TodoItem;
