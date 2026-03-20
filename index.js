if(process.env.NODE_ENV != "production"){
require('dotenv').config()
}

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require("method-override");
const mate = require("ejs-mate");
const ListRouter = require('./routes/list');
const ReviewRouter = require("./routes/review");
const userRouter = require("./routes/user");
const passport = require("passport");
const LocalStrategy = require("passport-local")
const User = require("./models/user");
const errContoller = require("./controller/error")

const session = require("express-session");
const {MongoStore} = require("connect-mongo");
const flash = require("connect-flash");
const app = express();



const dbUrl = process.env.MONGO_DB_URL;

// const store = MongoStore.create({
//     mongoUrl : dbUrl,
//     crypto : {
//         secret: process.env.SECRET
//     },
//     touchAfter : 24* 3600,
// })

// store.on('error', ()=>{
//   console.log('ERROR OCCURED IN MONGO_DB :', error );
// })



let seesionStorage = {
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires : Date.now() + 7 * 24 * 60 * 60*1000,
        maxAge: 7 * 24 * 60 * 60*1000,
        httpOnly : true,
    },
    store: MongoStore.create({
    mongoUrl : dbUrl,
    crypto : {
        secret: process.env.SECRET
    },
    touchAfter : 24* 3600,
})

}

app.use(session(seesionStorage));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



app.engine('ejs', mate);
app.use(methodOverride("_method"));
app.set("view engine", "ejs");
app.set(path.join(__dirname,"views"));

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));

app.use((err,req,res,next)=>{
  let {statusCode,message} = err;
  res.render("listing/err.ejs",{message});
  //res.status(statusCode).send(message);
})


// app.get("/",(req,res) => {
//     res.send("Servet Working");
// })

app.get("/demo",async(req,res) => {
    const newUser = new User({
        email:"keshu@123",
        username:"keshav"
    });

    let fakeUser = await User.register(newUser,'helloworld')
    res.send(fakeUser);
    

})


app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
})

app.use("/",userRouter);
app.use("/lists",ListRouter);
app.use("/lists/:id/reviews",ReviewRouter);
app.use((err,req,res,next)=>{
    let {status=500,message="Page Not Found"} = err;
    res.status(status).send(message);
});




// app.all((err,req,res,next) => {
//   next(new ExpressError(404,'PAGE NOT FOUND'))
// });


const url = "mongodb://127.0.0.1:27017/airbnb"

 async function main(){
    await mongoose.connect(dbUrl)
}
main().then(()=>{
console.log("Connected")
}).catch(err => console.log(err));
const PORT = 8080;
app.listen(PORT,()=> {
    console.log(`http://localhost:${PORT}`);   
})