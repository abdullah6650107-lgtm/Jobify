require('dotenv').config();

const mongoose=require('mongoose');
const bcrypt=require('bcryptjs');
const connect=require('./config/db');
const User=require('./models/User');
const Category=require('./models/Category');
const Job=require('./models/Job');
const Company=require('./models/Company');

async function seed(){
  try{
    await connect();
    const names=['Technology','Design','Marketing','Sales','Finance','Customer Support','Human Resources','Healthcare','Education','Engineering'];
    for(const name of names){
      await Category.updateOne(
        {slug:name.toLowerCase().replace(/[^a-z0-9]+/g,'-')},
        {$setOnInsert:{name,slug:name.toLowerCase().replace(/[^a-z0-9]+/g,'-')}},
        {upsert:true}
      );
    }

    const cats=await Category.find();
    let admin=await User.findOne({email:process.env.ADMIN_EMAIL||'admin@jobify.local'});
    if(!admin){
      const password=process.env.ADMIN_PASSWORD;
      if(!password||password.length<12)throw new Error('Set ADMIN_PASSWORD to at least 12 characters in backend/.env before seeding.');
      admin=await User.create({
        name:'JOBIFY Admin',
        email:process.env.ADMIN_EMAIL||'admin@jobify.local',
        password:await bcrypt.hash(password,12),
        role:'admin'
      });
    }

    let employer=await User.findOne({email:'careers@northstar.example'});
    if(!employer){
      employer=await User.create({
        name:'Northstar Talent Team',
        email:'careers@northstar.example',
        password:await bcrypt.hash('SeedEmployerPass123!',12),
        role:'employer',
        company:'Northstar Labs'
      });
    }

    await Company.updateOne(
      {name:'Northstar Labs'},
      {$setOnInsert:{
        name:'Northstar Labs',
        slug:'northstar-labs',
        description:'Northstar Labs builds thoughtful products and helps ambitious teams grow.',
        website:'https://example.com',
        industry:'Technology',
        size:'51-200 employees',
        location:'New York, NY',
        employer:employer._id,
        verified:true,
        status:'active'
      }},
      {upsert:true}
    );

    if(await Job.countDocuments()===0){
      const samples=[
        ['Senior Product Designer','Remote','Remote','Design',110000,145000,'Lead product design from discovery to polished delivery. Partner with product and engineering to build intuitive experiences.',['Figma','Design systems','Prototyping']],
        ['Full Stack Engineer','New York, NY','Full-time','Technology',130000,175000,'Build reliable customer-facing tools with a collaborative, product-minded team.',['Node.js','JavaScript','MongoDB']],
        ['Growth Marketing Manager','Austin, TX','Full-time','Marketing',90000,120000,'Own acquisition experiments and turn customer insights into sustainable growth.',['SEO','Analytics','Content']]
      ];
      for(const[t,l,type,cat,min,max,d,skills]of samples){
        const category=cats.find(c=>c.name===cat);
        await Job.create({
          title:t,
          company:'Northstar Labs',
          location:l,
          type,
          category:category._id,
          salaryMin:min,
          salaryMax:max,
          description:d,
          skills,
          requirements:['Relevant experience in a similar role','Clear written and verbal communication'],
          employer:employer._id,
          featured:true
        });
      }
    }

    console.log('Seed complete. Admin:',process.env.ADMIN_EMAIL||'admin@jobify.local','Employer: careers@northstar.example / SeedEmployerPass123!');
  }catch(e){
    console.error(e.message);
    process.exitCode=1;
  }finally{
    await mongoose.disconnect();
  }
}

seed();
