const path=require('path');
function notFound(req,res){
  if(req.method==='GET'&&!req.path.startsWith('/api/')){
    return res.status(404).sendFile(path.join(__dirname,'..','..','frontend','404.html'));
  }
  res.status(404).json({message:`Route not found: ${req.method} ${req.originalUrl}`});
}
function errorHandler(err,req,res,next){if(err.name==='MulterError')return res.status(400).json({message:err.code==='LIMIT_FILE_SIZE'?'File must be 5 MB or smaller.':err.message});if(err.name==='ValidationError')return res.status(400).json({message:Object.values(err.errors).map(e=>e.message).join(', ')});if(err.code===11000)return res.status(409).json({message:'This record already exists.'});const status=err.status||500;if(status>=500)console.error(err);res.status(status).json({message:status>=500?'An unexpected server error occurred.':err.message});}module.exports={notFound,errorHandler};
