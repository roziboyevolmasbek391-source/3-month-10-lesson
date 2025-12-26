import express from "express"

const app = express()

app.set("view engine", "ejs");

const users = [
  { id: 1, name: "Ali", age: 20 },
  { id: 2, name: "Vali", age: 25 },
  { id: 3, name: "Sami", age: 18 }
];

app.get("/", (req, res) => {
  res.render("users", { users });
});


app.listen(3000, () => console.log("Server iwlavotti"))