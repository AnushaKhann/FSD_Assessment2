
const express = require("express");
const app = express();

app.use(express.json());

let students = [
  { id: 1, name: "Amit", marks: 85 }
];

// ROUTE 1: GET /students
app.get("/students", (req, res) => {
  res.json(students);
});

// ROUTE 2: POST /students
app.post("/students", (req, res) => {
  const { name, marks } = req.body;

  if (!name || typeof marks !== "number") {
    return res.status(400).json({
      error: "Please provide 'name' (string) and 'marks' (number)"
    });
  }

  const newId = students.length ? students[students.length - 1].id + 1 : 1;

  const newStudent = { id: newId, name, marks };

  students.push(newStudent);

  res.status(201).json(newStudent);
});

// ROUTE 3: GET /students/:id
app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }

  res.json(student);
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
