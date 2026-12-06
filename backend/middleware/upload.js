const multer=require('multer'),path=require('path'),fs=require('fs'),crypto=require('crypto');
const dir=path.join(__dirname,'..','uploads');
fs.mkdirSync(dir,{recursive:true});
const storage=multer.diskStorage({destination:dir,filename:(req,file,cb)=>cb(null,`${crypto.randomBytes(16).toString('hex')}${path.extname(file.originalname).toLowerCase()}`)});
const resumeAllowed=new Set(['.pdf','.doc','.docx']);
const imageAllowed=new Set(['.jpg','.jpeg','.png','.webp']);
const resumeUpload=multer({storage,limits:{fileSize:5*1024*1024,files:1},fileFilter:(req,file,cb)=>resumeAllowed.has(path.extname(file.originalname).toLowerCase())?cb(null,true):cb(Object.assign(new Error('Only PDF, DOC and DOCX files are accepted.'),{status:400}))});
resumeUpload.avatar=multer({storage,limits:{fileSize:2*1024*1024,files:1},fileFilter:(req,file,cb)=>imageAllowed.has(path.extname(file.originalname).toLowerCase())?cb(null,true):cb(Object.assign(new Error('Only JPG, PNG and WEBP images are accepted.'),{status:400}))});
module.exports=resumeUpload;
