import React, { useContext, useState } from 'react';
import { TodoContext } from "../provider/provider";

const TodoInput = () => {
  const todoContext = useContext(TodoContext);
  const [text, setText] = useState('');

  if (!todoContext) return 

  const { addTodo } = todoContext;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      addTodo(text);
      setText('');
    }
  };

  return (
<div className='flex-items-center space-x-4 mb-6'>
    <form onSubmit={handleAdd}>
      
      <input className='flex-grow px-4 py-2 border-2 rounded' value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
>Add Todo</button>
    </form>
    </div>
  );
};

export default TodoInput;

