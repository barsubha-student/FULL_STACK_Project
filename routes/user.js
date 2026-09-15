const express=require("express");
const router=express.Router();
const User=require("../model/user.js");
const wrapAsync=require("../utils/wrapasync.js");
const passpost=require("passport");
const {saveRedirectUrl}=require("../middleware.js");

router.get("/sign-up", (req,res)=>{
    res.render("users/form.ejs");
})

router.post("/sign-up",wrapAsync (async(req,res)=>{
    try{
    let {email,username,password}=req.body;
    const newuser=await new User({email,username});
    const registerUser=await User.register(newuser,password);
    req.login(registerUser,(err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","Welcome to wanderlust");
        res.redirect("/listings");
    });
    }catch(e){
        req.flash("error",e.message);
        res.redirect("/sign-up");
    }
}));

//login

router.get("/login",(req,res)=>{
    res.render("users/login_from.ejs");
})

router.post("/login",saveRedirectUrl,passpost.authenticate("local",{
    failureRedirect:"/login",
    failureFlash:true,
}) ,(req,res)=>{
    req.flash("success","Welcome to wanderlust!. You are logged in!.");
    let redirectUrl=res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
})

router.get("/logout",(req,res,next)=>{
    req.logout((err)=>{
        if(err){
           return next(err);
        }
        req.flash("success","You are successfully logout!.");
        res.redirect("/listings");
    })
})
module.exports=router;