import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import indexRouter from "./router/index.js"

dotenv.config()
const app = express()

app.use(express.urlencoded({extended: true}))
app.use(express.json())


const corsOptions = {
      origin: process.env.FRONTEND_PORT, // Allow requests only from this origin
    };

app.use(cors(corsOptions));

app.use('/api', indexRouter)

app.listen(process.env.PORT , () => console.log("server is runing on loacalhost"))