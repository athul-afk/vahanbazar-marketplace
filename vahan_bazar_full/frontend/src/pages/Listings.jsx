import React, {useState, useEffect, useMemo} from 'react'
import BikeCard from '../components/BikeCard'
import FilterSidebar from '../components/FilterSidebar'
import CompareBar from '../components/CompareBar'

export default function Listings(){
  const [filters, setFilters] = useState({})
  const [bikes, setBikes] = useState([])
  const [compare, setCompare] = useState(()=> JSON.parse(localStorage.getItem('compare')||'[]'))

  useEffect(()=>{
    fetch('/api/bikes').then(r=>r.json()).then(setBikes).catch(err=>{
      // fallback to mock import if API not running
      import('../data/mock_bikes').then(m=>setBikes(m.default))
    })
  },[])

  const brands = useMemo(()=> [...new Set(bikes.map(b=>b.brand))], [bikes])

  function onCompareToggle(bike){
    let cur = [...compare]
    const idx = cur.findIndex(c=>c.id===bike.id)
    if(idx>-1) cur.splice(idx,1)
    else {
      if(cur.length>=3) { alert('Compare up to 3 models'); return }
      cur.push(bike)
    }
    setCompare(cur)
    localStorage.setItem('compare', JSON.stringify(cur))
  }

  function clearCompare(){ setCompare([]); localStorage.removeItem('compare') }

  const filtered = bikes.filter(b=>{
    if(filters.q && ! (b.name.toLowerCase().includes(filters.q.toLowerCase()) || b.brand.toLowerCase().includes(filters.q.toLowerCase()))) return false
    if(filters.brand && b.brand!==filters.brand) return false
    if(filters.fuel && b.fuel!==filters.fuel) return false
    if(filters.maxPrice && b.price>Number(filters.maxPrice)) return false
    return true
  })

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="md:col-span-1">
        <FilterSidebar filters={filters} setFilters={setFilters} brands={brands} />
      </div>
      <div className="md:col-span-3 space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Listings</h2>
          <div className="text-sm text-slate-500">{filtered.length} results</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map(b=> <BikeCard onCompareToggle={onCompareToggle} key={b.id} bike={b} />)}
        </div>
      </div>

      <CompareBar items={compare} clear={clearCompare} />
    </div>
  )
}
