import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors' 
import { connectDB } from './db/db.js';
import userRouter from './routes/user.routes.js';
import cookieParser from 'cookie-parser';
import captainRouter from './routes/captain.routes.js';
dotenv.config();
const app = express();

app.use(cors());
connectDB();
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cookieParser());

app.get('/',(req,res)=>{
    res.send('Hello world')
})

// Routes
app.use('/users',userRouter)
app.use('/captains',captainRouter)


export default app;