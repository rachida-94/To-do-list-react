
import React from "react";
export interface Todo {
id :string|number
text:string
completed:boolean;
}
export interface TodoContextType{
    todos:Todo[]
    addTodo: (text: string) => void
    toggleTodo:(id:number|string)=>void
    deleteTodo:(id:number|string)=>void

    editTodo:(id: string | number, newText: string)=>void
    clearCompleted:(id:number|string)=>void
}
export interface ThemeContextType{
    theme: 'light'|'Dark'
    toggleTheme:()=>void
}
export interface props{
    children:React.ReactNode
}
export interface FilterContextType{
    filter: "all"|"active"|"completed"
    setFilter:(filter:"all"|"active"|"completed")=>void
}