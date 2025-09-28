import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles/index.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Listings from './pages/Listings'
import Product from './pages/Product'
import Compare from './pages/Compare'
import Dashboard from './pages/Dashboard'
import Showrooms from './pages/Showrooms'
import UsedBikes from './pages/UsedBikes'

function App(){
  return (
    <BrowserRouter>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listings" element={<Listings />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/showrooms" element={<Showrooms />} />
          <Route path="/used" element={<UsedBikes />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)
