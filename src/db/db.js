const mongoose = require('mongoose');
const URL = process.env.URL





const  dbConnect = ()=>{
    mongoose.connect(URL)
    .then(()=>{
        console.log(`DB connected`)
    })
    .catch((err)=>{
        console.log(err)
    })
}

module.exports = dbConnect;