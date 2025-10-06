const express = require("express")
const app = express()
const userroute = require("./routes/user.js")
const busroute = require("./routes/bus.js")
const sequelize = require("./utill/db.js")
const port = 2003

console.log(`Server is Running...`)
app.use(express.json())
app.use(express.static("./public"))

app.get("/",(req,res)=>{
    res.status(200).send(`<h1> Welcome to Home Page... </h1>`)
})

app.use("/users",userroute)
app.use("/buses",busroute)

app.use((req,res)=>{
    res.status(404).send(`<h1>Page Not Found...</h1>`)
})

sequelize.sync({force:true}).then(
app.listen(port,()=>{
    console.log(`listening at http://localhost:${port}/`)
})).catch(e=>console.log(e))