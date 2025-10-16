const dotenv = require("dotenv");
dotenv.config();

const app = require('./src/app');
const port = 8080;

const dbconnect = require('./src/db/db')




//imported Db to run function
dbconnect();



app.listen(port,()=>{
    console.log(`server is running on ${port}`)
})