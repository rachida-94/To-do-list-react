import { useContext, useState } from 'react';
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
    <div className="flex items-center justify-between p-2 border rounded shadow-sm bg-white dark:bg-gray-800 dark:text-white">
      {/* Left-aligned buttons */}
      <div className="flex gap-2">
        {!Edit && (
          <button
            onClick={() => setEdit(true)}
            className="px-2 py-1 bg-yellow-400 hover:bg-yellow-500 text-black rounded transition-colors duration-200"
          >
            Edit
          </button>
        )}
        <button
          onClick={() => deleteTodo(todo.id)}
          className="px-2 py-1 bg-red-500 hover:bg-red-600 text-white rounded transition-colors duration-200"
        >
          Delete
        </button>
      </div>

      {/* Todo content */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="cursor-pointer"
        />
        {Edit ? (
          <>
            <input
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              className="border px-2 py-1 rounded"
            />
            <button
              onClick={handleEdit}
              className="px-2 py-1 bg-green-500 hover:bg-green-600 text-white rounded "
            >
              Save
            </button>
          </>
        ) : (
          <span className={todo.completed ? "line-through text-gray-400" : ""}>
            {todo.text}
          </span>
        )}
      </div>
    </div>
  );
};

export default TodoItem;