import React from 'react'

const demo = [
  {id:'s1', name:'Taurus Showroom', address:'MG Road, Coimbatore', contact:'7708741629'},
  {id:'s2', name:'Electra Hub', address:'RS Puram, Coimbatore', contact:'7708741630'},
]

export default function Showrooms(){
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Showrooms & Test Rides</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {demo.map(s=>(
          <div key={s.id} className="card">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{s.name}</div>
                <div className="text-sm text-slate-500">{s.address}</div>
                <div className="text-sm mt-2">Contact: {s.contact}</div>
              </div>
              <div>
                <button className="px-3 py-1 bg-indigo-600 text-white rounded">Book Test Ride</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
