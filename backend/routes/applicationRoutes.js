const r=require('express').Router(),c=require('../controllers/applicationController'),{protect,allow}=require('../middleware/auth');r.get('/mine',protect,allow('seeker'),c.mine);r.get('/saved',protect,allow('seeker'),c.saved);r.patch('/:id/status',protect,allow('employer','admin'),c.status);
r.delete('/:id',protect,allow('seeker'),c.withdraw);
module.exports=r;
