const fs = require('fs')
const path = require('path')
const dataPath = path.join(__dirname, '..', '..', 'frontend', 'src', 'data', 'mock_bikes.js')

// import mock data by reading and evaluating the JS export (simple hack)
function loadMock(){
  const content = fs.readFileSync(dataPath, 'utf8')
  // extract array literal between = and ; at end
  const match = content.match(/const bikes = ([\s\S]*?)\n;\n\nexport default bikes;/)
  if(match && match[1]){
    return eval(match[1])
  }
  return []
}

let bikes = loadMock()
let used = []

module.exports = {
  getAll: ()=> Promise.resolve(bikes),
  getById: (id)=> Promise.resolve(bikes.find(b=>b.id===id)),
  addUsed: (item)=> { used.unshift(item); return Promise.resolve(item) },
  getUsed: ()=> Promise.resolve(used),
  addBooking: (payload)=> { /* In production save to DB */ return Promise.resolve(payload) }
}
