const mongoose=require('mongoose');
const schema=new mongoose.Schema({
  name:{type:String,required:true,trim:true,maxlength:120,unique:true},
  slug:{type:String,required:true,trim:true,lowercase:true,unique:true},
  description:{type:String,trim:true,maxlength:5000,default:''},
  website:{type:String,trim:true,maxlength:300,default:''},
  industry:{type:String,trim:true,maxlength:120,default:''},
  size:{type:String,trim:true,maxlength:80,default:''},
  location:{type:String,trim:true,maxlength:120,default:''},
  logo:{type:String,default:''},
  coverImage:{type:String,default:''},
  employer:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
  verified:{type:Boolean,default:false},
  status:{type:String,enum:['active','pending','suspended'],default:'pending'}
},{timestamps:true});
module.exports=mongoose.model('Company',schema);
