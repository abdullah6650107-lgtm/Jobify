require('dotenv').config();
const express=require('express'),path=require('path'),helmet=require('helmet'),cors=require('cors'),rateLimit=require('express-rate-limit');
const connectDB=require('./config/db'),{notFound,errorHandler}=require('./middleware/error');
if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32){console.error('JWT_SECRET must contain at least 32 characters.');process.exit(1)}
const app=express();app.disable('x-powered-by');app.use(helmet({contentSecurityPolicy:false}));app.use(cors({origin:process.env.CLIENT_ORIGIN||'http://localhost:5000'}));app.use(express.json({limit:'1mb'}));app.use(express.urlencoded({extended:false,limit:'1mb'}));
app.use('/api/auth',rateLimit({windowMs:15*60*1000,limit:100,standardHeaders:true,legacyHeaders:false}));
app.use('/api/auth',require('./routes/authRoutes'));app.use('/api/jobs',require('./routes/jobRoutes'));app.use('/api/applications',require('./routes/applicationRoutes'));app.use('/api/admin',require('./routes/adminRoutes'));
app.use('/api/companies',require('./routes/companyRoutes'));
app.use('/api/notifications',require('./routes/notificationRoutes'));
app.use('/api/reports',require('./routes/reportRoutes'));
app.use('/api/health',(req,res)=>res.json({status:'ok'}));
app.use('/uploads',express.static(path.join(__dirname,'uploads'),{dotfiles:'deny',index:false}));
app.use(express.static(path.join(__dirname,'..','frontend')));app.get('/',(req,res)=>res.sendFile(path.join(__dirname,'..','frontend','index.html')));app.use(notFound);app.use(errorHandler);
const port=Number(process.env.PORT)||5000;connectDB().then(()=>app.listen(port,()=>console.log(`JOBIFY running at http://localhost:${port}`))).catch(e=>{console.error('Database connection failed:',e.message);process.exit(1)});
