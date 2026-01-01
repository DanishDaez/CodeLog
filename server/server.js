const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 3000;
const cors = require("cors");
const bodyParser = require("body-parser");
// const snippetSchema = require("../server/models/snippetSchema.js")
const route = require("./routes/snippetRoute");

require("dotenv").config();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(bodyParser.json());
app.use(express.json());
app.use("/", route);

mongoose.connect(process.env.MONGO_URL).then(() => {
  console.log("MongoDB connected successfully");
});

app.get("/", (req, res) => {
  res.send("At Root Route");
});
// app.post('/user', async(req, res)=>{
//     try{
//         const {title, snippet, category} = req.body
//         const newSnippet = await snippetSchema.create({
//         title,
//         snippet,
//         category
//     })
//     res.json({message: newSnippet, success: true})
//     console.log(newSnippet)
// } catch(err){
//     console.log(`Error: ${err}`)
// }
// })

app.listen(port, () => {
  console.log(`Listening at port ${port}`);
});
