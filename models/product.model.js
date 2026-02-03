const { default: mongoose } = require("mongoose");

const productSchema=new mongoose.Schema( {
 title:{type:String,required:true,unique:true},
 price:{type:Number,min:0,required:true},
 category:{type:String,enum:["clothes","electronic","sport"]},
 isAvalable:{type:Boolean,default:true}
})

const productModel = mongoose.model("product",productSchema);

module.exports=productModel