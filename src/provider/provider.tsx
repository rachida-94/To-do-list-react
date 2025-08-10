import React from "react";
import type{ props } from "../types";
import { useState } from "react"

import { useEffect } from "react";
import type{ TodoContextType } from "../types";

 export const TodoContext = React.createContext<TodoContextType | undefined>(undefined);
 

export function TodoProvider({children}:props){
const [todos,setTodos]=useState<{id:number;text:string;completed:boolean}[]>(()=>{
try {
      const saved = localStorage.getItem('myTodos');
      return saved ? JSON.parse(saved) : []
    } catch (error) {
      console.error('Failed to load todos:', error)
      return []
    }})
useEffect(()=>{

     
    try {
      localStorage.setItem('myTodos', JSON.stringify(todos));
    } catch (error) {
      console.error('Failed to save todos:', error);
    }
  
},[todos])
  
const addTodo=(text:string)=>{
    const newTodo={id:Date.now(),text:text,completed:false}
    setTodos((prev)=>[...prev,newTodo])



}
const toggleTodo =(id:number|string)=>{
 setTodos((prev)=> prev.map(todo=>todo.id === id ?{...todo,completed : !todo.completed}:todo ))
}

const deleteTodo=(id:number|string)=>{
    setTodos((prev)=>prev.filter(todo=>todo.id !==id))
}
const editTodo=(id: string | number, newText: string)=>{
 setTodos((prev)=>prev.map(todo=>todo.id ===id ? {...todo,text:newText}:todo))
}

const clearCompleted=()=>{
 setTodos((prev)=>prev.filter(todo =>!todo.completed))
}
return(
    <TodoContext.Provider value={{todos,addTodo,toggleTodo,deleteTodo,editTodo,clearCompleted}}>
 {children}
</TodoContext.Provider>
)

}