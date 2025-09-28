import React from 'react'
import { Link } from 'react-router-dom'
import bikes from '../data/mock_bikes'

export default function Home(){
  const featured = bikes.slice(0,3)
  return (
    <div>
      <div className="card mb-6">
        <h1 className="text-3xl font-bold">Find Your Next Two-Wheeler</h1>
        <p className="text-slate-600 mt-2">Browse bikes, scooters and EVs. Compare, calculate EMI, book test rides and more.</p>
        <div className="mt-4 flex gap-3">
          <Link to="/listings" className="px-4 py-2 bg-indigo-600 text-white rounded">Browse Listings</Link>
          <Link to="/used" className="px-4 py-2 border rounded">Sell Used Bike</Link>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-3">Trending</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featured.map(b=>(
            <div key={b.id} className="card">
              <img src={b.image} alt={b.name} className="w-full h-40 object-cover rounded" />
              <div className="mt-3">
                <div className="font-semibold">{b.name}</div>
                <div className="text-slate-500">{b.brand}</div>
                <div className="mt-2 font-bold text-indigo-600">₹{b.price.toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold">Upcoming Launches</h3>
        <ul className="mt-2">
          <li>Nova X (Aero) — Launch: 2025-10-15</li>
          <li>Bolt EV (Electra) — Launch: 2025-11-01</li>
        </ul>
      </div>
    </div>
  )
}
