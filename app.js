import express from 'express';
import { connectdb } from './src/config/db.js';
import route from './src/router/userRoutes.js';


const app=express()
connectdb()
app.use(express.json())
app.use('/user',route)
app.listen(2000,()=>{
    console.log('server started successfully')
})