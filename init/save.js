const Listings=require("../model/listing.js");
const mongoose = require('mongoose');
const initData=require("./data.js");

main().then((res)=>{
    console.log("Connect successfull!!");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/airbnb');
}

const initDb=async ()=>{
    await Listings.deleteMany({});
    let data=initData.map((obj)=>({...obj,owner:"6a8852b221336ff007bd2a4a"}));
    await Listings.insertMany(data);
    console.log("Data save successfull!!!!...");
}

initDb();
