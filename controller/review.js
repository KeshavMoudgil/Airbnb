const list = require("../models/list")
const Review = require("../models/review")

module.exports.createReview = async (req,res)=> {
  let lists = await list.findById(req.params.id);
  let newReview = new Review(req.body.review);
  newReview.author = req.user._id;
console.log(newReview);

 lists.reviews.push(newReview);
  await newReview.save();
  await lists.save();
  req.flash("success", "Review Added Succesfully");

  res.redirect(`/lists/${lists._id}`)
}

module.exports.deleteReview = async(req,res)=> {
  let {id,reviewId} = req.params;
await list.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});
await Review.findByIdAndDelete(reviewId);
req.flash("error", "Review Deleted Succesfully");

res.redirect(`/lists/${id}`) ;
}