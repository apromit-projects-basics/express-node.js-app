import express, { json } from "express";
import cors from "express";
import 'dotenv/config';

// Routers
import userController from './modules/users/controller';

const app = express(); // init app

app.use(cors());
app.use(json()); // получать реквесты в json

app.use('/users', userController);

app.use('/users', userController);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log('Server has been started on port: ', PORT);
    console.log(`URL: http://localhost:${PORT}`);
});