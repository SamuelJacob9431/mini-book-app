const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/books", async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM books ORDER BY id DESC"
  );

  res.json(result.rows);
});

app.post("/books", async (req, res) => {
  const { title, author, rating, status } = req.body;

  const result = await pool.query(
    `INSERT INTO books
     (title, author, rating, status)
     VALUES ($1,$2,$3,$4)
     RETURNING *`,
    [title, author, rating, status]
  );

  res.json(result.rows[0]);
});

app.delete("/books/:id", async (req, res) => {
  await pool.query(
    "DELETE FROM books WHERE id=$1",
    [req.params.id]
  );

  res.json({ message: "Deleted" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});