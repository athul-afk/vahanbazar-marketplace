import React, {useState} from 'react'

export default function FilterSidebar({filters, setFilters, brands}){
  const [local, setLocal] = useState(filters)
  function apply(){
    setFilters(local)
  }
  return (
    <div className="space-y-4 card">
      <div>
        <label className="block font-semibold">Search</label>
        <input value={local.q||''} onChange={e=>setLocal({...local, q: e.target.value})} className="mt-2 w-full border rounded px-2 py-1" placeholder="Search model or brand" />
      </div>
      <div>
        <label className="block font-semibold">Brand</label>
        <select value={local.brand||''} onChange={e=>setLocal({...local, brand: e.target.value})} className="mt-2 w-full border rounded px-2 py-1">
          <option value="">All</option>
          {brands.map(b=> <option key={b} value={b}>{b}</option>)}
        </select>
      </div>
      <div>
        <label className="block font-semibold">Fuel Type</label>
        <select value={local.fuel||''} onChange={e=>setLocal({...local, fuel: e.target.value})} className="mt-2 w-full border rounded px-2 py-1">
          <option value="">Any</option>
          <option value="Petrol">Petrol</option>
          <option value="Electric">Electric</option>
          <option value="Diesel">Diesel</option>
        </select>
      </div>
      <div>
        <label className="block font-semibold">Max Price (₹)</label>
        <input type="number" value={local.maxPrice||''} onChange={e=>setLocal({...local, maxPrice: e.target.value})} className="mt-2 w-full border rounded px-2 py-1" placeholder="e.g. 150000" />
      </div>
      <div className="flex gap-2">
        <button onClick={apply} className="px-3 py-1 bg-indigo-600 text-white rounded">Apply</button>
        <button onClick={()=>{setLocal({}); setFilters({})}} className="px-3 py-1 border rounded">Reset</button>
      </div>
    </div>
  )
}
