const express=require("express")
const cookieParser=require("cookie-parser")
const userRouter=require("./routes/user.routes.js")
const imageRouter=require("./routes/image.routes.js")
const app=express()
const cors = require("cors");

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));
app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(cookieParser())

app.use("/v1/auth",userRouter)
app.use("/v1/my-image",imageRouter)
module.exports=app;
