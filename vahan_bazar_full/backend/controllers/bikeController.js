const model = require('../models/bikeModel')

exports.listBikes = async (req,res)=>{
  const bikes = await model.getAll()
  res.json(bikes)
}

exports.getBike = async (req,res)=>{
  const bike = await model.getById(req.params.id)
  if(!bike) return res.status(404).json({error:'Not found'})
  res.json(bike)
}

exports.addUsed = async (req,res)=>{
  const item = req.body
  const saved = await model.addUsed(item)
  res.json(saved)
}

exports.getUsed = async (req,res)=>{
  const list = await model.getUsed()
  res.json(list)
}

exports.book = async (req,res)=>{
  const payload = req.body
  const saved = await model.addBooking(payload)
  res.json({status:'ok', payload: saved})
}
