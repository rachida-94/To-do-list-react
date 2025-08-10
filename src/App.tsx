
import './index.css'
import { TodoProvider } from './provider/provider'
import TodoInput from './todoInput/todoInput'
import TodoItem from './todoItem/todoItem'
import { useContext} from 'react'
import { TodoContext } from './provider/provider'
import TodoList from './todoList/todoList'
import { ThemeProvider } from './context/themeContext'
import { FilterProvider } from './FilterContext/FilterContext'
function App() {
  
  return (
    <>
    <ThemeProvider>
      <TodoProvider>
        <FilterProvider>
        <div className="min-h-screen bg-gray-500">
          <div className="max-w-xl mx-auto p-6">
         <div className="flex justify-between items-center mb-6">

       <h1 className="text-3xl font-bold">To Do List App 📝</h1>
       </div>
       <TodoInput/>
       
      <TodoList/>

   </div>
        </div>
       </FilterProvider>
      </TodoProvider>
        </ThemeProvider>
    </>
  )
}

export default App
