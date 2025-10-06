const express =require("express")
const route = express.Router()
const control = require("../controls/bus.js")
route.get("/",control.getControl)
route.get("/available/:seats",control.getSeatControl)
route.post("/",control.postControl)

module.exports = route