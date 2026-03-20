const express = require('express');
const router = express.Router({mergeParams: true});
const ExpressError = require("../utils/expressErr");
const wrapAsync = require("../utils/wrapAsync");
const {reviewSchema} = require("../schema");
const { isLoggedIn, isAuthor } = require('../middleware/login.js');
const { createReview, deleteReview } = require('../controller/review.js');

const validateReview = (req,res,next) => {
  let {error} =  reviewSchema.validate(req.body);
 if(error){
    const msg = error.details.map((el)=> el.message).join(",")
  throw(new ExpressError(402,{msg}));
 }else{
  next();
 }   
};

router.post("/",
  isLoggedIn, 
  validateReview,
  wrapAsync (createReview));

router.delete("/:reviewId",
  isAuthor,
  wrapAsync(deleteReview));



module.exports = router;
