import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js";
import userRouter from "./routes/userRoutes.js";
import fileUpload from "express-fileupload"
import videoRouter from "./routes/videoRouter.js";
dotenv.config();

let port = process.env.PORT | 4000;

const app = express();
app.use(express.json());
app.use(fileUpload({
    useTempFiles:true,
    tempFileDir:"/tmp/"
}))


app.get("/",(req,res)=>{
    res.send("Server is live...")
})

app.use("/api/youtube/user",userRouter);
app.use("/api/youtube/video",videoRouter)

app.listen(port,()=>{
    connectDB(),
    console.log(`Server is runing on port : ${port}`);
})