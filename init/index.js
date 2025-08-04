const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing=require("../model/listing.js");

main().then(()=>{
    console.log("connected to DB");
}).catch((err)=>{
    console.log(err);
});
async function main(){
    mongoose.connect('mongodb://127.0.0.1:27017/wonderful');
}

const initDB=async()=>{
    await Listing.deleteMany({});
    await Listing.insertMany(initData.data);
    console.log("Data was initialised");
};
initDB();

