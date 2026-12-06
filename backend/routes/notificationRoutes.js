const r=require('express').Router(),c=require('../controllers/notificationController'),{protect}=require('../middleware/auth');
r.use(protect);
r.get('/',c.list);
r.patch('/read-all',c.readAll);
r.patch('/:id/read',c.read);
r.delete('/:id',c.remove);
module.exports=r;
