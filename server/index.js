import express from 'express';
import mongodb from './config/db.js';  
import 'dotenv/config';

const app=express();
mongodb() ;

const PORT=6000

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

