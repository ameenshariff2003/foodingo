const express = require('express');
const app = express();
const cookieParser = require("cookie-parser")
const authRoutes = require('./routes/auth.routes')
const itemRoutes = require('./routes/food.routes')



//middleware
app.use(express.json());
app.use(cookieParser());



app.get("/",(req,res)=>{
    res.send("hello worls")
})

app.use('/auth',authRoutes);
app.use('/food',itemRoutes);


module.exports = app;
