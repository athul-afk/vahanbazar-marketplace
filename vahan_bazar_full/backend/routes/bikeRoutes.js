const express = require('express')
const router = express.Router()
const ctrl = require('../controllers/bikeController')

router.get('/bikes', ctrl.listBikes)
router.get('/bikes/:id', ctrl.getBike)
router.post('/used', ctrl.addUsed)
router.get('/used', ctrl.getUsed)
router.post('/book', ctrl.book)

module.exports = router
