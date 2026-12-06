const mongoose=require('mongoose');
const schema=new mongoose.Schema({
  reporter:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
  job:{type:mongoose.Schema.Types.ObjectId,ref:'Job'},
  reason:{type:String,required:true,trim:true,maxlength:1000},
  status:{type:String,enum:['open','reviewed','resolved','dismissed'],default:'open'}
},{timestamps:true});
module.exports=mongoose.model('Report',schema);
