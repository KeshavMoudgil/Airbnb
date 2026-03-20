const express = require('express');
const router = express.Router()
const ExpressError = require("../utils/expressErr");
const wrapAsync = require("../utils/wrapAsync");
const {isLoggedIn,isOwnwer} = require('../middleware/login');
const multer  = require('multer');
const {storage} = require("../Cloud-Config.js");
const upload = multer({ storage });



const listSchema = require("../schema");
const { index, renderForm, newListing, editListing, updateListing, showListing, destroyListing } = require('../controller/listing');

const validateSchema = (req,res,next) => {
  let {error} =  listSchema.validate(req.body);
 if(error){
    const msg = error.details.map((el)=> el.message).join(",")
  throw(new ExpressError(402,{msg}));
 }else{
  next();
 }  
};

router.route("/")
.get( wrapAsync(index))
.post(
  upload.single('image')
  ,wrapAsync(newListing))
// .post(upload.single('image'),(req,res)=>{
//   res.send(req.file);
// })


router.get("/new", isLoggedIn,renderForm)

router.get("/edit/:id",isLoggedIn, wrapAsync( editListing))

router.patch("/:id"
  ,isLoggedIn
  ,isOwnwer
  ,upload.single('list[image]')
  ,wrapAsync( updateListing));

router.get("/:id", wrapAsync( showListing) );



router.delete("/delete/:id",
   isLoggedIn,
   isOwnwer,
   wrapAsync( destroyListing));
   
module.exports = router;