const express = require('express');
const app = express();
app.get('/', (req,res)=>res.send('ClientFlow AI API'));
app.listen(3000);
