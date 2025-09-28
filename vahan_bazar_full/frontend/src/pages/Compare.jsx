import React from 'react'

export default function Compare(){
  const items = JSON.parse(localStorage.getItem('compare')||'[]')
  if(items.length===0) return <div className="card">No models selected. Go to Listings and add to compare.</div>
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Compare Models</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map(i=>(
          <div key={i.id} className="card">
            <img src={i.image} alt={i.name} className="w-full h-40 object-cover rounded" />
            <div className="font-semibold mt-2">{i.name}</div>
            <div className="text-slate-500">{i.brand}</div>
            <div className="mt-2 font-bold text-indigo-600">₹{i.price.toLocaleString()}</div>
            <div className="mt-2 text-sm">Engine: {i.engine}</div>
            <div className="text-sm">Mileage: {i.mileage}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
