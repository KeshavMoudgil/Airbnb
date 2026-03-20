const LIST = require("../models/list");
const Review = require("../models/review");

module.exports.isLoggedIn = (req,res,next) => {
    if(!req.isAuthenticated()){
        console.log(req);
        req.session.redirectUrl = req.originalUrl;
    req.flash("error", " You Should be Login For Create Listing");
   return res.redirect("/login");
  }
    next();
}

module.exports.saveRedirect = (req,res,next) => {
    if(req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
  next();
}

module.exports.isOwnwer = async (req,res,next) => {
    let {id} = req.params;
   let listing =  await LIST.findById(id);
   if(!listing.owner._id.equals(res.locals.currUser._id)){
    req.flash("error", " You Don't Have Permission for this Operation!");
    res.redirect(`/lists/${id}`);
   }
   next();
}

module.exports.isAuthor = async (req,res,next) => {
    let {id,reviewId} = req.params;
   let review =  await Review.findById(reviewId);
   if(!review.author.equals(res.locals.currUser._id)){
    req.flash("error", " You Don't Have Permission for this Operation!");
    return res.redirect(`/lists/${id}`);
   }
   next();
}