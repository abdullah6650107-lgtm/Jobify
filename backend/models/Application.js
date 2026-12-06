const mongoose=require('mongoose');
const schema=new mongoose.Schema({job:{type:mongoose.Schema.Types.ObjectId,ref:'Job',required:true},applicant:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},coverLetter:{type:String,trim:true,maxlength:4000},resume:{type:String,required:true},status:{type:String,enum:['pending','shortlisted','accepted','rejected'],default:'pending'}},{timestamps:true});
schema.index({job:1,applicant:1},{unique:true});module.exports=mongoose.model('Application',schema);
