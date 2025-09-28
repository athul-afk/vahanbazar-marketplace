const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const bikeRoutes = require('./routes/bikeRoutes')

const app = express()
app.use(cors())
app.use(bodyParser.json())
app.use('/api', bikeRoutes)

// serve frontend static in production (optional)
const path = require('path')
app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')))
app.get('*', (req,res)=> {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'dist', 'index.html'))
})

const PORT = process.env.PORT || 5000
app.listen(PORT, ()=> console.log('Backend running on', PORT))
