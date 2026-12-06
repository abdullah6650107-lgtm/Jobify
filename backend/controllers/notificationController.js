const Notification=require('../models/Notification');
exports.list=async(req,res,next)=>{try{const notifications=await Notification.find({user:req.user._id}).sort('-createdAt').limit(100);res.json({notifications});}catch(e){next(e)}};
exports.read=async(req,res,next)=>{try{const notification=await Notification.findOne({_id:req.params.id,user:req.user._id});if(!notification)return res.status(404).json({message:'Notification not found.'});notification.isRead=true;await notification.save();res.json({notification});}catch(e){next(e)}};
exports.readAll=async(req,res,next)=>{try{await Notification.updateMany({user:req.user._id,isRead:false},{$set:{isRead:true}});res.json({message:'All notifications marked as read.'});}catch(e){next(e)}};
exports.remove=async(req,res,next)=>{try{await Notification.findOneAndDelete({_id:req.params.id,user:req.user._id});res.json({message:'Notification deleted.'});}catch(e){next(e)}};
