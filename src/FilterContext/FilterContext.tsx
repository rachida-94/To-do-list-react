import React, { type ReactNode } from "react";
import type{ FilterContextType } from "../types";
import { useState } from "react";
export const FilterContext=React.createContext<FilterContextType|undefined>(undefined)

export const FilterProvider=({children}:{children:ReactNode})=>{
    const[filter,setFilter]=useState<'all'|'active'|'completed'>('all')

    return(
        <FilterContext.Provider value={{filter,setFilter}}>{children}</FilterContext.Provider>
    )

}