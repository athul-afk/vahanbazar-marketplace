import React from 'react'
import { Link } from 'react-router-dom'

export default function BikeCard({bike, onCompareToggle}){
  return (
    <div className="card">
      <div className="flex gap-4">
        <img src={bike.image} alt={bike.name} className="w-28 h-20 object-cover rounded" />
        <div className="flex-1">
          <Link to={'/product/'+bike.id} className="text-lg font-semibold">{bike.name}</Link>
          <div className="text-sm text-slate-500">{bike.brand} • {bike.fuel}</div>
          <div className="mt-2 font-bold text-indigo-600">₹{bike.price.toLocaleString()}</div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <button onClick={()=>onCompareToggle(bike)} className="px-3 py-1 border rounded">Compare</button>
          <button className="px-3 py-1 bg-indigo-600 text-white rounded">Book Test Ride</button>
        </div>
      </div>
    </div>
  )
}
