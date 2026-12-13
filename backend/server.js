require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");
const app = express();
app.use(cors());

app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err.message);
  } else {
    console.log("MySQL connected successfully!");
  }
});

app.get("/", (req, res) => {
  res.send("College Event Portal Backend is working!");
});

app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
 
  if (!name || !email || !password) {
    return res.status(400).send("All fields are required");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = `
    INSERT INTO users (name, email, password)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [name, email, hashedPassword], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).send("Email already registered");
      }

      return res.status(500).send("Database error");
    }

    res.status(201).send("User registered successfully");
  });
});
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send("Email and password are required");
  }

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], async (err, results) => {
    if (err) {
      return res.status(500).send("Database error");
    }

    if (results.length === 0) {
      return res.status(401).send("Invalid email or password");
    }

    const user = results[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
  return res.status(401).send("Invalid email or password");
}

res.json({
  message: "Login successful",
  user_id: user.id,
  role: user.role
});
  });
});

app.get("/events", (req, res) => {
  const sql = `
    SELECT 
      events.*,
      events.capacity - COUNT(registrations.id) AS remaining_seats
    FROM events
    LEFT JOIN registrations
      ON events.id = registrations.event_id
    GROUP BY events.id
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).send("Database error");
    }

    res.json(results);
  });
});
app.get("/events/:id", (req, res) => {
  const eventId = req.params.id;

  const sql = `
    SELECT 
      events.*,
      events.capacity - COUNT(registrations.id) AS remaining_seats
    FROM events
    LEFT JOIN registrations
      ON events.id = registrations.event_id
    WHERE events.id = ?
    GROUP BY events.id
  `;

  db.query(sql, [eventId], (err, results) => {
    if (err) {
      return res.status(500).send("Database error");
    }

    if (results.length === 0) {
      return res.status(404).send("Event not found");
    }

    res.json(results[0]);
  });
});
app.post("/events/:id/register", (req, res) => {
  const eventId = req.params.id;
  const { user_id } = req.body;

  if (!user_id) {
    return res.status(400).send("User ID is required");
  }

  // Check event capacity, event date
  const eventSql = "SELECT capacity, event_date FROM events WHERE id = ?";

  db.query(eventSql, [eventId], (err, eventResults) => {
    if (err) {
      return res.status(500).send("Database error");
    }

    if (eventResults.length === 0) {
      return res.status(404).send("Event not found");
    }

    const capacity = eventResults[0].capacity;
    const eventDate = eventResults[0].event_date;

const today = new Date();

if (new Date(eventDate) < today) {
  return res.status(400).send("Registration for this event is closed");
}

    // Count current registrations
    const countSql =
      "SELECT COUNT(*) AS registered FROM registrations WHERE event_id = ?";

    db.query(countSql, [eventId], (err, countResults) => {
      if (err) {
        return res.status(500).send("Database error");
      }

      const registered = countResults[0].registered;

      if (registered >= capacity) {
        return res.status(400).send("This event is full");
      }

      // Register the user
      const insertSql = `
        INSERT INTO registrations (user_id, event_id)
        VALUES (?, ?)
      `;

      db.query(insertSql, [user_id, eventId], (err, result) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res
              .status(409)
              .send("You are already registered for this event");
          }

          return res.status(500).send("Database error");
        }

        res.status(201).send("Event registered successfully!");
      });
    });
  });
});
app.get("/my-registrations/:userId", (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT
      events.id,
      events.title,
      events.description,
      events.event_date,
      events.venue,
      events.category
    FROM registrations
    JOIN events
      ON registrations.event_id = events.id
    WHERE registrations.user_id = ?
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      return res.status(500).send("Database error");
    }

    res.json(results);
  });
});
function checkAdmin(req, res, next) {
  const userId = req.body?.user_id || req.query.user_id;

  if (!userId) {
    return res.status(401).send("User ID is required");
  }

  const sql = "SELECT role FROM users WHERE id = ?";

  db.query(sql, [userId], (err, results) => {
    if (err) {
      return res.status(500).send("Database error");
    }

    if (results.length === 0) {
      return res.status(404).send("User not found");
    }

    if (results[0].role !== "admin") {
      return res.status(403).send("Admin access required");
    }

    next();
  });
}
app.post("/admin/events", checkAdmin, (req, res) => {
  const {
    user_id,
    title,
    description,
    event_date,
    venue,
    category,
    capacity
  } = req.body;

  if (
    !title ||
    !event_date ||
    !venue ||
    !category ||
    !capacity
  ) {
    return res.status(400).send("Required fields are missing");
  }

  const sql = `
    INSERT INTO events
    (title, description, event_date, venue, category, capacity)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [title, description, event_date, venue, category, capacity],
    (err, result) => {
      if (err) {
        return res.status(500).send("Database error");
      }

      res.status(201).send("Event created successfully");
    }
  );
});
app.delete("/admin/events/:id", checkAdmin, (req, res) => {
  const eventId = req.params.id;

  const deleteRegistrationsSql =
    "DELETE FROM registrations WHERE event_id = ?";

  db.query(deleteRegistrationsSql, [eventId], (err) => {
    if (err) {
      return res.status(500).send("Database error");
    }

    const deleteEventSql = "DELETE FROM events WHERE id = ?";

    db.query(deleteEventSql, [eventId], (err, result) => {
      if (err) {
        return res.status(500).send("Database error");
      }

      if (result.affectedRows === 0) {
        return res.status(404).send("Event not found");
      }

      res.send("Event and registrations deleted successfully");
    });
  });
});
app.put("/admin/events/:id", checkAdmin, (req, res) => {
  const eventId = req.params.id;

  const {
    title,
    description,
    event_date,
    venue,
    category,
    capacity
  } = req.body;

  if (
    !title ||
    !event_date ||
    !venue ||
    !category ||
    !capacity
  ) {
    return res.status(400).send("Required fields are missing");
  }

  const sql = `
    UPDATE events
    SET
      title = ?,
      description = ?,
      event_date = ?,
      venue = ?,
      category = ?,
      capacity = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [
      title,
      description,
      event_date,
      venue,
      category,
      capacity,
      eventId
    ],
    (err, result) => {
      if (err) {
        return res.status(500).send("Database error");
      }

      if (result.affectedRows === 0) {
        return res.status(404).send("Event not found");
      }

      res.send("Event updated successfully");
    }
  );
});
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});