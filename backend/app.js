import express from 'express';
import { port,mongoURI } from './config.js';
import mongoose from 'mongoose';
import bookrouter from './routes/bookrouter.js';
import cors from 'cors';
import path from 'path';

const app = express();
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());


app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));



app.get('/',(req,res)=>{
    console.log(req)
    return res.status(200).send("Hello World!");
})

app.use('/books', bookrouter);


mongoose
    .connect(mongoURI)
    .then(()=>{
        console.log("Connected to MongoDB");
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        })
    })
    .catch((error)=>{
        console.error("Error connecting to MongoDB:", error);
    })

