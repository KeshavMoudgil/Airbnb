const User = require("../models/user")
module.exports.SignupForm = (req,res) => {
    res.render("listing/user/user.ejs");
}

module.exports.createSignup = async (req,res,next) => {
    const {username,email,password} = req.body;
    const newUser = new User({
        username : username,
        email:email,
    })
   const fakeUser =  await User.register(newUser,password);
   req.login(fakeUser,(err)=>{
    if(err){
        next(err)
    }
    req.flash("success", "Welcome to Airbnb");
    res.redirect("/lists")
   })
    
    
}

module.exports.loginForm = (req,res) => {
    res.render("listing/user/login.ejs")
}

module.exports.createLogin =  async(req,res)=>{
    req.flash("success","Welcome To AirBnb!");
    let redirectUrl = res.locals.redirectUrl  || "/lists";
     res.redirect(redirectUrl);
}

module.exports.logOut = (req,res,next)=> {
    req.logOut((err)=>{
        if(err){
           return next(err)
        }
     req.flash("success","Logged Out Succesfully");
     res.redirect("/lists");   
    })
}