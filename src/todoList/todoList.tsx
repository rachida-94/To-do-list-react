import {useContext} from "react";
import { TodoContext } from "../provider/provider";
import TodoItem from "../todoItem/todoItem";
import { useState } from "react";
import { FilterContext } from "../FilterContext/FilterContext";
export default function TodoList (){
    const context = useContext(TodoContext);
    const filterCtx=useContext(FilterContext)
  const[theme,setTheme]=useState<"light"|"Dark">('light')
  if (!context || !filterCtx) return <p>Error:Missing Provider</p>

  const { todos,toggleTodo,clearCompleted } = context
  const toggleTheme=()=>setTheme((t)=>(t ==="light" ? "Dark":"light"))
  const {filter,setFilter}=filterCtx
  const filteredTodos=todos.filter(todo=>{
    if (filter === "active") return !todo.completed
    if (filter === "completed") return todo.completed
    else if(filter === "all") return todos
  })
    return(
        <div className={`min-h-screen p-6 transition-colors duration-300 
            ${theme ==="light"? "bg-white text-black":"bg-gray-900 text-white"}`}
        >
            <button onClick={toggleTheme}
             className="mb-4 px-4 py-2 rounded bg-blue-900 " >
               {theme==="light"?"🌙Dark":"☀️light"}
            </button>
            <div>
                <button onClick={()=>setFilter("all")} className={` m-4 px-2 py-1 border-2 rounded ${ filter === "all"? "bg-purple-500 ":"bg-gray-200"}`}>All</button>
                <button onClick={()=>setFilter("completed")} className={` m-4 px-2 py-1 border-2 rounded ${ filter === "completed"? "bg-purple-500 ":"bg-gray-200"}`}>Completed</button>
                <button onClick={()=>setFilter("active")} className={` m-4 px-2 py-1 border-2 rounded ${ filter === "active"? "bg-purple-500 ":"bg-gray-200"}`}>Active</button>
                <button onClick={()=>clearCompleted('')} className=" m-4 px-2 py-1 bg-red-400 text-white rounded">ClearCompleted</button>
            </div>
            
                {filteredTodos.length === 0 ? (
        <p>No todos yet!</p>
      ) : (
        <ul className="space-y-2">
          {filteredTodos.map((todo) => (
            <li key={todo.id} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />
              <span className={todo.completed?"line-through":""}>{todo.text}</span>
            </li>
          ))}
        </ul>
      )}
      </div>
    )}