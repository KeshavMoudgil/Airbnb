const list = require("../models/list");
const wrapAsync = require("../utils/wrapAsync");
module.exports.index = async (req,res) => {
  allLists = await list.find();
  res.render("listing/list.ejs",{allLists});
}

module.exports.renderForm = (req,res) => {
  res.render("listing/new.ejs")
}

module.exports.newListing = async(req,res,next) => {
  let url = req.file.path;
  let filename = req.file.filename;
  
  const {title,description,price,location,country} = req.body;
  const newList = await new list({
    title:title,
    description:description,
    price:price,
    location:location,
    country:country,
  })
  newList.image = {url,filename};
  newList.owner = req.user._id;
 await newList.save();
 req.flash("success", "Home Registered Succesfully");
  res.redirect("/lists");
}

module.exports.editListing = async (req,res) => {
  let {id} = req.params;
  const newData = await list.findById(id);
  res.render("listing/edit.ejs",{newData});
}

module.exports.updateListing = async(req,res) => {
  const {id} = req.params;
 let listing = await list.findByIdAndUpdate(id,{...req.body.list});
 if(typeof req.file !== 'undefined'){
  let url = req.file.path;
  let filename = req.file.filename;
  listing.image = {url,filename};
  listing.save();
 };
 req.flash("success", "Details Updated Succesfully");
  res.redirect(`/lists/${id}`);
}

module.exports.showListing = async(req,res) => {
  const {id} = req.params;
  const List =  await list.findById(id)
  .populate({path: "reviews",populate:{path:"author"}})
  .populate("owner");
  console.log(List);
  
  if(!List){
    req.flash("error", "Home Cant Exists What You Want To See");
    res.redirect('/lists')
  }
  res.render("listing/show.ejs",{List});
};

module.exports.destroyListing = async(req,res) => {
  const {id} = req.params;
  await list.findByIdAndDelete(id);
  req.flash("error", "Home Deleted Succesfully");
  res.redirect("/lists");
}