const mongoose=require('mongoose')
const conn=mongoose.connect("mongodb://localhost:27017/PMS")
if(conn){
    console.log("Database connected successfully!");
}
else{
    console.log("Database cannot connected!")
}