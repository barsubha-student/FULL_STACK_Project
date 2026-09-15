const Listing=require("./model/listing.js");
const expressError=require("./utils/expressError.js");
const reviewSchema=require("./reviewSchema.js");
const listingSchema=require("./schema.js")
const Review=require("./model/review.js");

module.exports.isLoggedin=(req,res,next)=>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl=req.originalUrl;
        req.flash("error","You must be logged in to create listings");
        return res.redirect("/login");
    }
    next();
}
module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
}
module.exports.isOwner=async(req,res,next)=>{
    let {id}=req.params;
    let listing = await Listing.findById(id);
    
    if (!listing.owner.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the owner of the Listing!!.");
        return res.redirect(`/listings/${id}`);
    }
    next();
}
module.exports.validateReview=(req,res,next)=>{
    let {error}=reviewSchema.validate(req.body);
    if(error){
        next(new expressError(400,"Send the valid data!."));
    }else{
        next();
    }
}

module.exports.validateListing=(req,res,next)=>{
    let {error}=listingSchema.validate(req.body);
    if(error){
        next(new expressError(400,"Send the valid data!."));
    }else{
        next();
    }
};

module.exports.isReviewOwner=async(req,res,next)=>{
    let {id,reviewId}=req.params;
    let review = await Review.findById(reviewId);
    
    if (!review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the owner of the Review!!.");
        return res.redirect(`/listings/${id}`);
    }
    next();
}