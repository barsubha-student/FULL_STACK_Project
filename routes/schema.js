const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapasync.js");
const Review=require("../model/review.js");
const Listing = require("../model/listing.js");
const{validateReview,isLoggedin,isReviewOwner}=require("../middleware.js");

//review route
router.post("/", isLoggedin,validateReview,wrapAsync(async (req, res) => {
  console.log("SUbha");
    let {id}=req.params;
  let listing=await Listing.findById(id);
  let reviewNew=new Review(req.body.review);
  reviewNew.author=req.user._id;
  listing.reviews.push(reviewNew._id);
  await reviewNew.save();
  await listing.save();
  res.redirect(`/listings/${id}`);
}));

router.delete("/:reviewId",isLoggedin,isReviewOwner,wrapAsync(async(req,res)=>{
    let {id,reviewId}=req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});
    await Review.findByIdAndDelete(reviewId)
    res.redirect(`/listings/${id}`);
}))

module.exports=router;
