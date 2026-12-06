const r=require('express').Router(),c=require('../controllers/companyController'),{protect,allow}=require('../middleware/auth');
r.get('/',c.list);
r.get('/mine/followed',protect,allow('seeker'),c.mine);
r.get('/:id',c.get);
r.post('/',protect,allow('employer','admin'),c.create);
r.patch('/:id',protect,allow('employer','admin'),c.update);
r.post('/:id/follow',protect,allow('seeker'),c.follow);
module.exports=r;
