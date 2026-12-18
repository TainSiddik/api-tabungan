import express from 'express';
import userRouter from './routes/user.route.js';
import authRouter from './routes/auth.route.js';

const app = express();

app.use(express.json());

app.use('/auth', authRouter);
app.use('/user', userRouter);

export default app;
