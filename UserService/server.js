import express from 'express';
import dotenv from 'dotenv';
import axios from 'axios';
import session from 'express-session';
import AuthRouter from './routes/auth.route.js'
dotenv.config();

const app = express();

app.use(session({ secret: "supersecret", resave: false, saveUninitialized: true }));


app.use("/auth",AuthRouter);
app.get("/me", (req, res) => {
  if (!req.session.user) return res.status(401).send("Not logged in");
  res.json(req.session.user);
});

// app.listen(3000, () => console.log("Server running at http://localhost:3000"));

app.listen(3000, ()=>{
    console.log("Hi i'm listening @ port 3000");
})