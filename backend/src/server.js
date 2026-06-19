import express from "express";
import notesRoutes from "../src/routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
connectDB();

//middleware
app.use(express.json());

app.use("/api/notes", notesRoutes);


app.listen(PORT, () => {
    console.log("Server Start on Port:", PORT);
});

//Pass do BD
//ZlN4nr0J7UrxaX2q

//link da BD
//mongodb+srv://cleberveremachi_db_user:ZlN4nr0J7UrxaX2q@cluster0.njijs4z.mongodb.net/?appName=Cluster0