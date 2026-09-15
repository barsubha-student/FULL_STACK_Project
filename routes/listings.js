const express=require("express");
const router=express.Router();

const Listing=require("../model/listing.js");
const wrapAsync=require("../utils/wrapasync.js");
const {isLoggedin,isOwner,validateListing,validateReview}=require("../middleware.js");


router.get("/",wrapAsync(async (req,res)=>{
    let data=await Listing.find({});
    res.render("listing/index.ejs",{data});
}));

//create route start
router.get("/new",isLoggedin,wrapAsync(async (req,res)=>{
    res.render("listing/form.ejs");
}))

router.post("/",isLoggedin,validateListing,wrapAsync(async (req,res)=>{
    let newdata=new Listing(req.body.listing);
    newdata.owner=req.user._id;
    await newdata.save();
    req.flash("success","New listings is created!.");
    res.redirect("/listings");
}))
router.get("/:id",wrapAsync(async (req,res)=>{
    let {id}=req.params;
    let data=await Listing.findById(id).populate({path:"reviews", populate:{path:"author"}}).populate("owner");
    if(!data){
        req.flash("error","Listing Not Exits!.");
        return res.redirect("/listings");
    }
    res.render("listing/indi.ejs",{data});
}));
//Update route start
router.get("/:id/edit",isLoggedin,wrapAsync(async (req,res)=>{
    let {id}=req.params;
    let data=await Listing.findById(id);
    if(!data){
        req.flash("error","Listing Not Exits!.");
        return res.redirect("/listings");
    }
    res.render("listing/edit.ejs",{data});
}));

router.put("/:id", isLoggedin, isOwner,validateListing,wrapAsync(async (req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(
        id,
        req.body.listing,
        {
            runValidators:true,
            returnDocument:"after",
        }
    )
    req.flash("success","Listing Update successfully!.");
    res.redirect(`/listings/${id}`);
}))
//update route end
router.delete("/:id",isLoggedin,isOwner,wrapAsync(async (req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","Listing Deleted successfully!.")
    res.redirect("/listings");
}))

module.exports=router;
