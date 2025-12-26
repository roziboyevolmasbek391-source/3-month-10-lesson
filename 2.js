import express from "express"

const app = express()

app.set("view engine", "ejs");

const score = 78;

app.get("/", (req, res) => {
  res.render("score", { score });
});

app.listen(3000, () => console.log("Server iwlavotti"))