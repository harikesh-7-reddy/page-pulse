const express = require('express');
const app = express();
app.use(express.json({limit:'8kb'}));
app.get('/api/health', (_,res)=>res.json({status:'ok'}));
app.use('/api', require('./routes/audit'));
module.exports = app;
