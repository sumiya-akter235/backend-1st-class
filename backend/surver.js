import dotenv from "dotenv"
import express from "express";
import cors from "cors";
import { MongoClient } from 'mongodb';
import mongoose from "mongoose";
import productrouter from "./src/routes/product.router.js";



dotenv.config();

const port = process.env.PORT

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api",productrouter)

const users = [
 {
        id: 1,
        name: "Nadiya Akter",
        age: 19,
        department: "CST",
    },
    {
        id: 2,
        name: "Samiya Akter",
        age: 18,
        department: "EEE"
    },
    {
        id: 3,
        name: "Salma Akter",
        age: 20,
        department: "CT"
    },
    {
        id: 4,
        name: "Taniya Akter",
        age: 18,
        department: "MT",
    },
    {
        id: 5,
        name: "Sumiya Akter",
        age: 22,
        department: "CST"
    },
    {
        id: 6,
        name: "Anika Islam",
        age: 19,
        department: "CT"
    },
    {
        id: 7,
        name: "Rubaiya Akter",
        age: 20,
        department: "EEE"
    },
    {
        id: 8,
        name: "Abdullah",
        age: 18,
        department: "MT"
    },
    {
        id: 9,
        name: "Anik",
        age: 21,
        department: "CST",
    },
    {
        id: 10,
        name: "Tamim Khandaker",
        age: 18,
        department: "CT"
    },
];

app.get("/", (req, res) => {
  res.send("surver is running");
});
app.get("/about", (req, res) => {
  res.send("response server");
});
app.get("/users", (req, res) => {
  res.json(users);
});

mongoose.connect(process.env.MONGO_URI)
 .then(()=> {
    console.log("MongoDB connected");
    app.listen(port, () => {
  console.log("surver is running");
});
 })
 .catch((err)=>{
    console.error("MongoDB connection error;",err.message);
 });





