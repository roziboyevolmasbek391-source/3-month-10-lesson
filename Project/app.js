import express from "express" 

const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({extended: true}))

let students = [];

app.get("/", (req, res ) => {
    res.render("students", {students});
});


app.get("/add", (req, res ) => {
    res.render("add-student", {error: null});
});

app.post("/add", (req, res ) => {

    const { name, age } = req.body;

    if (!name || !age) {
        return res.render("add-student", {error: "Barcha maydonlarni toldiring"})
    }

    students.push({name, age: Number(age)})
    res.redirect("/")
});

app.listen(3000, () => console.log("Server iwlayapti"));