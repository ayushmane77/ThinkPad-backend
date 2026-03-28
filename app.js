require("dotenv").config();
const express = require('express');
const mongoose = require('mongoose');
const routes = require('./Routes/index.js');
const app = express();
const cors = require("cors");


app.use(cors({
  origin: [
    "http://localhost:5173",     // local dev
    "https://your-frontend.vercel.app" // production (later)
  ],
  credentials: true
}));


app.use(express.json());

const PORT = process.env.PORT || 4000;

app.get('/', (req, res) => {
    res.send("hello world");
});

app.use('/', routes);
const atlasConnection = process.env.atlasConnection || process.env.MONGODB_URL;

mongoose.connect(atlasConnection)
.then(()=>{
    app.listen(PORT,()=>{
        console.log(`server started on port : ${PORT}` );
    })
})
.catch((err)=>{
    console.log(err); 
})