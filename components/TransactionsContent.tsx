'use client'
import { useState } from "react";
import { FaHistory } from "react-icons/fa";

const TransactionsContent = () => {
    const [selected,setSelected] = useState("income");
    
  const handleSubmit=()=>{}
  return (
    <div className="py-2 px-12 w-screen   h-[calc(100vh-5rem)] relative">
      
    
    <div className="p-4 border border-1 border-slate-400 w-3/4 h-4/5 mt-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl">

    <form onSubmit={handleSubmit}>
        <div className="w-full flex gap-4">
        <label>Entry Type</label>
       <input type="radio" name="entry"/><p>Income</p>
       <input type="radio" name="entry"/><p>Expense</p>
        </div>

    </form>

    </div>






      
    </div>
  )
}

export default TransactionsContent
