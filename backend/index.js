import express from 'express'
import router from './routes/PostRoutes.js'
import cors from 'cors'
// import dotenv from 'dotenv'
// dotenv.config()
// console.log(process.env.GEMINI_API_KEY)

const app = express()
const port = 3000

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api',router)

app.listen(port,()=>{console.log("running")})