import e from "express";
import express from "express";

const app = express();
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

const empList = [
  { id: 1, name: "dexter", role: "fsd" },
  { id: 2, name: "alice", role: "ui/ux" },
];

app.get("/", (req, res) => {
  res.render("home", { empList });
});
app.get("/add", (req, res) => {
  res.render("add");
});

app.post("/add", (req, res) => {
  const { name } = req.body;

  const newEmp = {
    id: empList.length + 1,
    name,
  };

  empList.push(newEmp);

  res.redirect("/");
});

app.get("/edit/:id", (req, res) => {
  const { id } = req.params;
  const Employee = empList.find((e) => e.id === Number(id));

  res.render("edit", { Employee });
});

app.post("/edit/:id", (req, res) => {
  const { id } = req.params;

  const index = empList.findIndex((e) => e.id === Number(id));
  const { name } = req.body;

  empList[index] = {
    name,
  };

  res.redirect("/");
});

app.get("/delete/:id", (req, res) => {
  const { id } = req.params;

  const index = empList.findIndex((e) => e.id === Number(id));

  empList.splice(index, 1);
  res.redirect("/"); 
});

const port = 5001;

app.listen(port, (err) => {
  if (err) {
    return console.log(err);
  }

  console.log(`server is running on port ${port}`);
});
