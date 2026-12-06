const r=require('express').Router(),c=require('../controllers/reportController'),{protect,allow}=require('../middleware/auth');
r.post('/',protect,c.create);
r.get('/',protect,allow('admin'),c.list);
r.patch('/:id',protect,allow('admin'),c.update);
module.exports=r;
