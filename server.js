const app=require('./src/app'); const mongoose=require('mongoose'); require('dotenv').config();
const port=process.env.PORT||5000;
if(process.env.MONGO_URI){mongoose.connect(process.env.MONGO_URI).then(()=>app.listen(port,()=>console.log(`API on ${port}`))).catch(e=>{console.error(e);process.exit(1)});} else app.listen(port,()=>console.log(`API on ${port}`));
