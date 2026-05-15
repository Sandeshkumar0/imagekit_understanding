import "dotenv/config";
import express from "express";
import Post from "./src/model/post.model.js";
import uploadFile from "./src/services/imagekit.sevice.js";

import multer from "multer"
import connectDB from "./src/db/db.js"

const app = express();

const uploads = multer({storage:multer.memoryStorage()});

connectDB();


app.use(express.json());


app.get('/',(req,res)=>{
    console.log("hello")
})

app.post('/create-post',uploads.single("image"), async  (req,res) => {

    console.log(req.body);
    console.log(req.file);

    const result = await uploadFile(req.file.buffer);

    const post = await Post.create({
        image:result.url,
        caption:req.body.caption
    })

    console.log(result);
    res.json({ success: true, result });
})


export default app;