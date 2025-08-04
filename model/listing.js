// const mongoose = require("mongoose");
// const Schema= mongoose.Schema;

// const listngSchema= new Schema({
//     title: {
//        type: String,
//         required:true,
//     },
//     description:String,
//     image: {
//       type: String,
//       default:
//         "https://unsplash.com/photos/a-person-standing-on-top-of-a-sand-dune-gVDUuJaG_wM",
//       set: (v) =>
//         v === ""
//           ? "https://unsplash.com/photos/a-person-standing-on-top-of-a-sand-dune-gVDUuJaG_wM"
//           : v,
//     },
//     price:Number,
//     locaton:String,
//     country: String,
// });
// const Listing= mongoose.model("Listing",listngSchema);
// module.exports=Listing;




// const mongoose = require("mongoose");
// const Schema = mongoose.Schema;

// const listingSchema = new Schema({
//   title: {
//     type: String,
//   },
//   description: String,
//   image: {
//     url: {
//       type: String,
//       default:
//         "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
//       set: (v) =>
//         v === ""
//           ? "https://unsplash.com/photos/a-person-standing-on-top-of-a-sand-dune-gVDUuJaG_wM"
//           : v,
//     },
//   },
//   price: Number,
//   location: String,  
//   country: String,
// });
//  const Listing= mongoose.model("Listing",listingSchema);
//  module.exports=Listing;

const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
  },
  description: String,
  image: {
    type: String,
    default:
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGFrZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    set: (v) =>
      v === ""
        ? "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGFrZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
        : v,
  },
  price: Number,
  location: String,
  country: String,
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
