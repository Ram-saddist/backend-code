const express=require("express")
const app=express()
const port=2000
const cors=require("cors")
const mongoose=require("mongoose")
const userRoute=require("./routes/userRoute.js")

//app middleware 
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
//db connection
mongoose.connect("mongodb+srv://sivaram:sivaram@cluster0.0u7y0h0.mongodb.net/learn?appName=Cluster0")
    .then(()=>{
        console.log("DB connected")
    })
    .catch(err=>{
        console.log(err)
    })


app.use("/",userRoute)



app.listen(port,()=>console.log("server is running on port",port))