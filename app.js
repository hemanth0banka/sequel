const express = require("express")
const app = express();
const sequelize = require("./util/db.js")
const home = require("./model/home.js")
const port = 2002;
console.log(`SERVER IS RUNNING ......................................`)

app.use(express.json())
app.get("/",(req,res)=>{
    (async ()=>{
        try{
            let data = await home.findAll()
            res.status(200).send(data)
        }catch(e){
            res.status(500).send(e)
        }
    })()
})
app.post("/",(req,res)=>{
    (async ()=>{
        try{
            let nam = req.body.name
            let data = await home.create({
                name : nam
            })
            res.status(201).send(`created`)
        }catch(e){
            res.status(500).send(e)
        }
    })()
})

sequelize.sync({force:true}).then(
    app.listen(port,()=>{
    console.log(`litening at http://localhost:${port}/`)
})
).catch(e=>console.log(e))