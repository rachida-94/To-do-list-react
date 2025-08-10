import ReactNode, { useEffect, useState } from "react";
import React from "react";
import type{ props, ThemeContextType } from "../types";

export const ThemeContext=React.createContext<ThemeContextType|undefined>(undefined)
 export const ThemeProvider=({children}:props)=>{
const[theme,setTheme]=useState<"light"|"Dark">(()=>
{
try{
    const saved=localStorage.getItem('theme')
    return(saved as "light"|"Dark") || 'light'
}
catch{
    return "light"
}
})
useEffect(()=>{
    try{
        localStorage.setItem('theme',theme)
    }
    catch{}
    
},[theme])
const toggleTheme=()=>setTheme((t)=>(t ==="light" ? "Dark":"light"))

return<ThemeContext.Provider value={{theme,toggleTheme}}>{children}</ThemeContext.Provider>
 }