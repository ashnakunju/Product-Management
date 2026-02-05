const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

/* LOGIN */
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username=? AND password=?";
  db.query(sql, [username, password], (err, result) => {
    if (result.length > 0) {
      res.json({ success: true });
    } else {
      res.json({ success: false });
    }
  });
});

/* GET PRODUCTS */
app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    res.json(result);
  });
});

/* ADD PRODUCT */
app.post("/products", (req, res) => {
  const { name, price, quantity } = req.body;

  db.query(
    "INSERT INTO products (name, price, quantity) VALUES (?, ?, ?)",
    [name, price, quantity],
    () => res.send("Added")
  );
});

/* DELETE */
app.delete("/products/:id", (req, res) => {
  db.query("DELETE FROM products WHERE id=?", [req.params.id], () => {
    res.send("Deleted");
  });
});

/* UPDATE */
app.put("/products/:id", (req, res) => {
  const { name, price, quantity } = req.body;

  db.query(
    "UPDATE products SET name=?, price=?, quantity=? WHERE id=?",
    [name, price, quantity, req.params.id],
    () => res.send("Updated")
  );
});

/* REPORT */
app.get("/report", (req, res) => {
  db.query(
    "SELECT COUNT(*) as totalProducts, SUM(price*quantity) as totalValue FROM products",
    (err, result) => res.json(result[0])
  );
});

app.listen(3000, () => console.log("Server running on port 3000"));
