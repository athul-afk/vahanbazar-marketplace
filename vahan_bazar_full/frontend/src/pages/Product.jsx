import React, {useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'

function EMI({price}){
  const p = Number(price)
  const [months, setMonths] = React.useState(36)
  const [rate, setRate] = React.useState(9.5)
  const monthly = (p * (rate/1200)) / (1 - Math.pow(1+rate/1200, -months))
  return (
    <div className="card mt-4">
      <h4 className="font-semibold">EMI Calculator</h4>
      <div className="mt-2">Price: ₹{p.toLocaleString()}</div>
      <div className="mt-2 flex gap-2 items-center">
        <label className="text-sm">Tenure (months)</label>
        <input type="number" value={months} onChange={e=>setMonths(Number(e.target.value))} className="border rounded px-2 py-1 w-24" />
        <label className="text-sm">Rate (%)</label>
        <input type="number" value={rate} onChange={e=>setRate(Number(e.target.value))} className="border rounded px-2 py-1 w-24" />
      </div>
      <div className="mt-2 font-bold">Approx EMI: ₹{Math.round(monthly).toLocaleString()}</div>
    </div>
  )
}

function FuelCalc({mileage}) {
  const [km, setKm] = React.useState(60)
  const [cost, setCost] = React.useState(110)
  const m = mileage.includes('km/charge') ?  Number(mileage.split(' ')[0]) : Number(mileage.split(' ')[0])
  const daily = (km / m) * cost
  return (
    <div className="card mt-4">
      <h4 className="font-semibold">Fuel Cost Calculator</h4>
      <div className="mt-2">Estimated mileage: {mileage}</div>
      <div className="mt-2 flex gap-2 items-center">
        <label className="text-sm">Daily km</label>
        <input type="number" value={km} onChange={e=>setKm(Number(e.target.value))} className="border rounded px-2 py-1 w-24" />
        <label className="text-sm">Fuel/Charge cost</label>
        <input type="number" value={cost} onChange={e=>setCost(Number(e.target.value))} className="border rounded px-2 py-1 w-24" />
      </div>
      <div className="mt-2 font-bold">Daily fuel cost: ₹{Math.round(daily)}</div>
    </div>
  )
}

export default function Product(){
  const {id} = useParams()
  const [bike, setBike] = useState(null)

  useEffect(()=>{
    fetch('/api/bikes/'+id).then(r=>r.json()).then(setBike).catch(err=>{
      import('../data/mock_bikes').then(m=>{
        const b = m.default.find(x=>x.id===id) || m.default[0]
        setBike(b)
      })
    })
  },[id])

  if(!bike) return <div className="card">Loading...</div>

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 card">
        <img src={bike.image} alt={bike.name} className="w-full h-64 object-cover rounded" />
        <h2 className="text-2xl font-bold mt-4">{bike.name}</h2>
        <div className="text-slate-500">{bike.brand} • {bike.fuel}</div>
        <div className="mt-2 font-bold text-indigo-600 text-xl">₹{bike.price.toLocaleString()}</div>
        <div className="mt-4">
          <h4 className="font-semibold">Specifications</h4>
          <table className="w-full mt-2 text-sm">
            <tbody>
              <tr><td className="py-1">Engine</td><td className="py-1">{bike.engine}</td></tr>
              <tr><td className="py-1">Mileage</td><td className="py-1">{bike.mileage}</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <div className="card">
          <h4 className="font-semibold">Offers & Booking</h4>
          <div className="mt-2">Special bank offers, exchange deals and more.</div>
          <button onClick={()=>{
            const payload = {bikeId: bike.id, date: new Date().toISOString(), name: 'Demo User'}
            fetch('/api/book', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)}).then(()=>alert('Booked (demo)'))
          }} className="mt-4 w-full px-3 py-2 bg-indigo-600 text-white rounded">Book Test Ride</button>
        </div>

        <EMI price={bike.price} />
        <FuelCalc mileage={bike.mileage} />
      </div>
    </div>
  )
}
