import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar(){
  const loc = useLocation();
  return (
    <nav className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-2xl font-bold text-indigo-600">Vahan Bazar</Link>
            <Link to="/listings" className={loc.pathname.startsWith('/listings') ? 'text-indigo-600' : 'text-slate-600'}>Listings</Link>
            <Link to="/used" className={loc.pathname==='/used' ? 'text-indigo-600' : 'text-slate-600'}>Used Bikes</Link>
            <Link to="/showrooms" className={loc.pathname==='/showrooms' ? 'text-indigo-600' : 'text-slate-600'}>Showrooms</Link>
            <Link to="/dashboard" className={loc.pathname==='/dashboard' ? 'text-indigo-600' : 'text-slate-600'}>Dashboard</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/compare" className="px-3 py-1 rounded bg-indigo-50 text-indigo-600">Compare</Link>
            <button className="px-4 py-1 border rounded">Login</button>
          </div>
        </div>
      </div>
    </nav>
  )
}
