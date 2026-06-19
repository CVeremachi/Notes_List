import express from "express";
import { createNote, deleteNote, getAllnotes, updateNote, getnotebyId } from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getAllnotes);
router.get("/:id", getnotebyId);
router.post("/", createNote);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);
// app.get("/api/notes", (req, res)=>{
//     res.status(200).send("you got 35 notes");
// });


// app.post("/api/notes", (req, res)=>{
//     res.status(201).json({message:"Post created successfully"});
// });

// app.put("/api/notes/:id", (req, res)  => {
//       res.status(200).json({message:"Note updated siccessfuly"});  
// });

// app.put("/api/notes/:id", (req, res)  => {
//       res.status(200).json({message:"Note deleted siccessfuly"});  
// });

export default router;