const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Generate the next ID for tables without AUTO_INCREMENT
function getNextId(table, callback) {
  const allowedTables = ["reservations", "contact_messages"];

  if (!allowedTables.includes(table)) {
    return callback(new Error("Invalid table"));
  }

  const sql = `SELECT COALESCE(MAX(id), 0) + 1 AS nextId FROM ${table}`;

  db.query(sql, (err, results) => {
    if (err) {
      return callback(err);
    }

    callback(null, results[0].nextId);
  });
}

// Backend status
app.get("/api/status", (req, res) => {
  res.json({
    message: "Breath Coffee Backend is running!",
    status: "Success"
  });
});

// Get categories
app.get("/api/categories", (req, res) => {
  const sql = "SELECT * FROM categories ORDER BY id";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Categories error:", err);
      return res.status(500).json({
        message: "Failed to fetch categories."
      });
    }

    res.json(results);
  });
});

// Get products and flavors
app.get("/api/products", (req, res) => {
  const sql = `
    SELECT p.*, c.name AS category
    FROM products p
    JOIN categories c ON p.category_id = c.id
    WHERE p.is_available = TRUE
    ORDER BY p.id
  `;

  db.query(sql, (err, products) => {
    if (err) {
      console.error("Products error:", err);
      return res.status(500).json({
        message: "Failed to fetch products."
      });
    }

    const flavorSQL = `
      SELECT product_id, name, price
      FROM product_flavors
      ORDER BY id
    `;

    db.query(flavorSQL, (flavorErr, flavors) => {
      if (flavorErr) {
        console.error("Flavors error:", flavorErr);
        return res.status(500).json({
          message: "Failed to fetch flavors."
        });
      }

      const menuItems = products.map((product) => ({
        ...product,
        price: Number(product.price),
        flavors: flavors
          .filter((flavor) => flavor.product_id === product.id)
          .map((flavor) => ({
            name: flavor.name,
            price: Number(flavor.price)
          }))
      }));

      res.json(menuItems);
    });
  });
});

// Save reservation
app.post("/api/reservations", (req, res) => {
  const {
    name,
    email,
    phone,
    date,
    time,
    guests,
    requests
  } = req.body;

  if (!name || !email || !phone || !date || !time || !guests) {
    return res.status(400).json({
      message: "Please fill in all required reservation fields."
    });
  }

  getNextId("reservations", (idErr, nextId) => {
    if (idErr) {
      console.error("Reservation ID error:", idErr);
      return res.status(500).json({
        message: "Failed to generate reservation ID."
      });
    }

    const sql = `
      INSERT INTO reservations
      (id, name, email, phone, reservation_date, reservation_time,
       guests, special_requests)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        nextId,
        name,
        email,
        phone,
        date,
        time,
        guests,
        requests || null
      ],
      (err) => {
        if (err) {
          console.error("Reservation save error:", err);
          return res.status(500).json({
            message: "Failed to save reservation."
          });
        }

        res.status(201).json({
          message: "Reservation saved successfully!",
          reservationId: nextId
        });
      }
    );
  });
});

// Save contact message
app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      message: "Please fill in all contact fields."
    });
  }

  getNextId("contact_messages", (idErr, nextId) => {
    if (idErr) {
      console.error("Contact ID error:", idErr);
      return res.status(500).json({
        message: "Failed to generate message ID."
      });
    }

    const sql = `
      INSERT INTO contact_messages
      (id, name, email, subject, message)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [nextId, name, email, subject, message],
      (err) => {
        if (err) {
          console.error("Contact save error:", err);
          return res.status(500).json({
            message: "Failed to save message."
          });
        }

        res.status(201).json({
          message: "Your message was sent successfully!",
          messageId: nextId
        });
      }
    );
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});