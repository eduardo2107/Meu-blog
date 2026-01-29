import express from "express";
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const port = 3000;
const pasta = path.dirname(fileURLToPath(import.meta.url));

const posts = [];

app.set("view engine", "ejs");
app.set("views",       path.join(pasta, "view"));
app.use(express.static(path.join(pasta, 'public')));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
   
    res.render("home", { posts });
});

app.get("/about", (req, res) => {
    res.render("about");
});

app.get("/form", (req, res) => {
    res.render("form");
});

app.get("/resposta", (req, res) => {
    res.render("resposta");
});


app.post("/comentarios", (req, res) => {
  const { nome, comentario } = req.body;  
  const resposta = { nome, comentario }; 
  posts.push(resposta) 

  res.redirect("/resposta");
});

app.get("/posts", (req, res) => {
    res.render("posts", { posts });
});


app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});


