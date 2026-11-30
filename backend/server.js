import { configDotenv } from 'dotenv';
import express, { json } from 'express';
import cors from 'cors';

import {Router as unitConvert_Router} from './router/conversionRoutes.js';

configDotenv()
const app = express();
const port = process.env.PORT;
app.use(cors()); // middleware
app.use(json()); // allow to read json request

app.use('/unitConverter',unitConvert_Router)


try {
    app.listen(port,()=>{
        console.log("Server is running on port: ",port)
    })
} catch (error) {
    console.error("Server crashed on port: ",port)
    console.log(error);
}

