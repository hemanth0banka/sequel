const express = require("express")
const route = express.Router()
const control = require("../controls/user.js")

route.get("/",control.getcontrol)
route.post("/",control.postcontrol)
route.put("/:id",control.putcontrol)
route.delete("/:id",control.deletecontrol)

module.exports = route