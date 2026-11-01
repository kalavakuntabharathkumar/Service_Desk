const express=require('express');const cors=require('cors');const app=express();app.use(cors());app.use(express.json());
app.get('/api/health',(req,res)=>res.json({status:'ok'}));
app.use('/api/auth',require('./routes/auth'));app.use('/api/tickets',require('./routes/tickets'));
app.use((err,req,res,next)=>{console.error(err);res.status(err.status||500).json({error:err.message||'Internal server error'});});module.exports=app;
