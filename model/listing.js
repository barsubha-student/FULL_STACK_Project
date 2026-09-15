const mongoose = require("mongoose");
const Review=require("./review.js");
const User=require("./user.js");

const listingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  image: {
    type: String,
    default:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e",

    set: (v) =>
      v.trim() === ""
        ? "https://images.unsplash.com/photo-1497250681960-ef046c08a56e"
        : v,
  },

  location: {
    type: String,
    required: true,
  },

  country: {
    type: String,
    required: true,
  },
  price:{
    type:Number,
    required:true,
  },
  reviews:[{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Review"
  }],
  owner:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  }
});

listingSchema.post("findOneAndDelete",async(listing)=>{
  if(listing){
    await Review.deleteMany({_id: {$in: listing.reviews}});
  }
})
const Listings = mongoose.model("Listings", listingSchema);

module.exports = Listings;