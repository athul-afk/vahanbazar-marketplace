import React from 'react'
import { Link } from 'react-router-dom'

export default function CompareBar({items, clear}){
  if(items.length===0) return null
  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white shadow-lg rounded-lg px-4 py-3 flex gap-4 items-center z-50">
      <div className="font-semibold">Compare ({items.length})</div>
      <div className="flex gap-2">
        {items.map(i=> <div key={i.id} className="text-sm">{i.name}</div>)}
      </div>
      <Link to="/compare" className="ml-4 px-3 py-1 bg-indigo-600 text-white rounded">Go to Compare</Link>
      <button onClick={clear} className="ml-2 px-2 py-1 border rounded">Clear</button>
    </div>
  )
}
