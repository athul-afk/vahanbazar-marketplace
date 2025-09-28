import React, {useState} from 'react'

export default function UsedBikes(){
  const [listings, setListings] = useState(()=> JSON.parse(localStorage.getItem('used')||'[]'))
  const [form, setForm] = useState({name:'',brand:'',price:'',condition:'Good',image:''})

  function submit(e){
    e.preventDefault()
    const id = Date.now().toString()
    const item = {...form, id}
    const newL = [item,...listings]
    setListings(newL)
    localStorage.setItem('used', JSON.stringify(newL))
    // also send to backend (demo)
    fetch('/api/used', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(item)}).catch(()=>{})
    alert('Listed for sale (local demo).')
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Used Bikes - Sell Your Bike</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <form onSubmit={submit} className="space-y-3">
            <div>
              <label className="block text-sm">Bike Name</label>
              <input required value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="w-full border rounded px-2 py-1" />
            </div>
            <div>
              <label className="block text-sm">Brand</label>
              <input required value={form.brand} onChange={e=>setForm({...form, brand:e.target.value})} className="w-full border rounded px-2 py-1" />
            </div>
            <div>
              <label className="block text-sm">Price (₹)</label>
              <input required type="number" value={form.price} onChange={e=>setForm({...form, price:e.target.value})} className="w-full border rounded px-2 py-1" />
            </div>
            <div>
              <label className="block text-sm">Condition</label>
              <select value={form.condition} onChange={e=>setForm({...form, condition:e.target.value})} className="w-full border rounded px-2 py-1">
                <option>Excellent</option>
                <option>Good</option>
                <option>Fair</option>
              </select>
            </div>
            <div>
              <label className="block text-sm">Image URL (optional)</label>
              <input value={form.image} onChange={e=>setForm({...form, image:e.target.value})} className="w-full border rounded px-2 py-1" />
            </div>
            <div>
              <button className="px-3 py-2 bg-indigo-600 text-white rounded">List Bike</button>
            </div>
          </form>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Current Listings</h3>
          <div className="space-y-3">
            {listings.map(l=>(
              <div key={l.id} className="card flex items-center gap-3">
                {l.image ? <img src={l.image} alt={l.name} className="w-20 h-16 object-cover rounded" /> : <div className="w-20 h-16 bg-slate-100 flex items-center justify-center">No Image</div>}
                <div className="flex-1">
                  <div className="font-semibold">{l.name}</div>
                  <div className="text-sm text-slate-500">{l.brand} • {l.condition}</div>
                </div>
                <div className="font-bold">₹{Number(l.price).toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
