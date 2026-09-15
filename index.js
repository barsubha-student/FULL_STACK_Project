const express=require("express");
const app=express();
const mongoose = require('mongoose');
const path=require("path");
const methodOverride=require("method-override");
const ejsmate=require("ejs-mate");
const expressError=require("./utils/expressError.js");
const session=require("express-session");
const flash=require("connect-flash");
const passport=require("passport");
const LocalStrategy=require("passport-local").Strategy;
const User=require("./model/user.js");
const userRouter=require("./routes/user.js");

const listing=require("./routes/listings.js")
const schema=require("./routes/schema.js");
const { register } = require("module");

app.engine("ejs",ejsmate);
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

main().then((res)=>{
    console.log("Connect successfull!!");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/airbnb');
}
const sessionOption={
    secret:"MysuperSecret",
    resave:false,
    saveUninitialized:false,
    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true
    }
};
app.use(session(sessionOption));
app.use(flash());


app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser())

app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user;
    next();
})


// app.get("/demo-user",async(req,res)=>{
//     const newUser=new User({
//         email:"barsu@gmailcom",
//         username:"Subha@05"
//     })
//     let result=await User.register(newUser,"Subha05");
//     res.send(result);
// })

// app.get("/test-session", (req, res) => {
//     req.session.username = "Subha";

//     console.log(req.session);

//     res.send("Session created!");
// });
// app.get("/check-session", (req, res) => {
//     console.log(req.session);

//     res.send(req.session.username || "No session found");
// });

app.use("/listings",listing);
app.use("/listings/:id/reviews",schema);
app.use("/",userRouter);

app.all("/{*splat}",(req,res,next)=>{
    next(new expressError(404,"Page not found"));
})

app.use((err,req,res,next)=>{
    let {status=500,message="Something went wrong!"}=err;
    res.status(status).render("error.ejs",{message});
})


app.listen(8080,()=>{
    console.log("The app is listen in 8080 port!!.")
})