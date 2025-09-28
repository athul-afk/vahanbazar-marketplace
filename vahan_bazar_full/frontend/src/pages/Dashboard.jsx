import React, {useEffect, useState} from 'react'

export default function Dashboard(){
  const [bikes, setBikes] = useState([])
  useEffect(()=>{ fetch('/api/bikes').then(r=>r.json()).then(setBikes).catch(()=>{}) },[])
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Dealer Dashboard (Demo)</h2>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card">
          <div className="font-semibold">Total Models</div>
          <div className="text-3xl font-bold mt-2">{bikes.length}</div>
        </div>
        <div className="card">
          <div className="font-semibold">Leads</div>
          <div className="text-3xl font-bold mt-2">—</div>
        </div>
        <div className="card">
          <div className="font-semibold">Bookings</div>
          <div className="text-3xl font-bold mt-2">—</div>
        </div>
      </div>
    </div>
  )
}
