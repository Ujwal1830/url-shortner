import express from 'express';
import userRouter from './routes/user.routes.js';
import urlRouter from './routes/url.routes.js';
import { authenticationMiddleware } from './middlewares/auth.middleware.js';

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Hello from the url-shortner API!' });
});
app.use(authenticationMiddleware);
app.use(urlRouter);
app.use('/users', userRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});