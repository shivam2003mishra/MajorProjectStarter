const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing=require("./model/listing.js");
const path=require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const wrapAsync=require("./utils/wrapAsync.js");
const ExpressError=require("./utils/ExpressError.js");
const listingSchema=require("./schema.js")

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate);
app.use(express.static(path.join(__dirname,"/public")));
app.use(express.static('public'));


main().then(()=>{
    console.log("connected to DB");
}).catch((err)=>{
    console.log(err);
});
async function main(){
    mongoose.connect('mongodb://127.0.0.1:27017/wonderful');
}

app.get("/",(req,res)=>{
    res.send("I am root");
});

const validateListing=(req,res,next)=>{
    let {error}=listingSchema.validate(req.body);

    if(error){
        let errMsg=error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400,errMsg);
    }
    else{
        next();     
    }
};

// app.get("/testListing",async(req,res)=>{
//     let sampleListing=new Listing({
//         title: "My new villa",
//         description:"By the beach",
//         price:1200,
//         location:"goa",
//         country:"India",
//     });
//     await sampleListing.save();
//     console.log("response saved");
//     res.send("Succesfull testing");
// });

// Index route
app.get("/listings",wrapAsync( async(req,res)=>{
    const allListings=await Listing.find({});
    res.render("listings/index",{allListings});
})
);

//New route
app.get("/listings/new",(req,res)=>{
    res.render("listings/new.ejs")
});

//Show route
app.get("/listings/:id",wrapAsync( async(req,res)=>{
    let {id}=req.params;
    const listing= await Listing.findById(id);
    res.render("listings/shows.ejs",{listing});  
})
);

//create route----------------------------------------------
// app.post("/listings", async(req,res,next)=>{
//     try{
//         const newListing=new Listing(req.body.listing);
//     await newListing.save();
//     res.redirect("/listings");
//     }catch(err){
//         next(err);
//     }
    
// });
app.post("/listings",validateListing,wrapAsync( async(req,res,next)=>{
    // if(!req.body.listng){
    //     throw new ExpressError(400,"Send valid data for listing");
    // }
    // const newListing=new Listing(req.body.listing);
    // if(!newListing.title){
    //     throw new ExpressError(400,"Title is missing");
    // }
    // if(!newListing.description){
    //     throw new ExpressError(400,"Description is missing");
    // }
    // if(!newListing.price){
    //     throw new ExpressError(400,"Price is missing");
    // }
    // if(!newListing.location){
    //     throw new ExpressError(400,"Location is missing");
    // }

    // let result=listingSchema.validate(req.body);
    // console.log(result);
    
    const newListing=new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
})
);

//edit route
app.get("/listings/:id/edit",wrapAsync( async(req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id);
    res.render("listings/edit.ejs",{listing});
})
);
//update route
app.put("/listings/:id",validateListing,wrapAsync( async(req,res)=>{    
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    res.redirect(`/listings/${id}`);
})
);

//delete route
app.delete("/listings/:id",wrapAsync( async(req,res)=>{
    let {id}=req.params;
    let deletedList=await Listing.findByIdAndDelete(id);
    console.log(deletedList);
    res.redirect("/listings");
})
);

// app.all("*",(req,res,next)=>{
//     next(new ExpressError(404, "Page not found"));
// });

app.use((err,req,res,next)=>{
    let {statusCode=500,message="Something went wrong"}=err;
    res.status(statusCode).render("error.ejs",{message});   
    // res.status(statusCode).send(message);
});

app.listen(8000,()=>{
    console.log("app is listening on port 8000");
});
