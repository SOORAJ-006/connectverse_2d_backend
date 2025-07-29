import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';


import userRoutes from './http/routes/user.routes'

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());
app.use('/api/v1/user' , userRoutes);

const port = process.env.PORT || 3000;
app.listen(port, ()=> {
  console.log(`server running on http://localhost:${port}`);
})