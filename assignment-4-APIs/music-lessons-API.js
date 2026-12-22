// Implement API endpoints with appropriate functionality using
// Express.js (in Node.js)

// Implement one additional endpoint of your choice (can be
// POST or GET, but with a different implementation) - have at
// least 3 endpoints in total.

// Have a config (or .env) file to store your credentials (do not
// leave your private information here)

// Add HTTP response codes and error handling to your
// endpoint’s implementation

// Add the appropriate validation for any parameters and/or
// payloads in your request

// Create a MySQL database with at least 1 table
// Use appropriate SQL queries to interact with the database in
// your Node.js application and demonstrate at least two
// different queries.

// Have correct but minimal imports per file (do not import
// things you do not use)

// Document how to run your API in a markdown file, including
// editing the config/env file, any installation requirements, up to
// how to run the code and what is supposed to happen. Make
// sure you have a run (or main) function that runs your
// assignment.

//My API will allow users to book music lessons, view available lesson times,
// and cancel lessons if needed. Every booking will include the student's name,
// lesson date and time, the number of students attending and instrument they are learning.
// My API will keep track of available lesson slots and maximum number of students each lesson can hold.

// Setting up dependencies

require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");

// Express server

const app = express();
const PORT = 5050;
app.use(express.json());

//mySQL connection pool

const pool = mysql.createPool({
  host: process.env.host,
  user: process.env.user,
  password: process.env.password,
  database: process.env.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

//POST request to create new booking

app.post("/bookings", (req, res) => {
  const { lesson_id, student_name, number_of_students } = req.body;
  console.log("Received from Postman:", req.body);

  // Check all booking details included

  if (!lesson_id || !student_name || !number_of_students) {
    return res
      .status(400)
      .json({ error: "You have missed some booking information" });
  }

  // Check for at least 1 student being booked
  if (number_of_students <= 0) {
    return res
      .status(400)
      .json({ error: "Number of students must be at least 1" });
  }

  // Check lesson exists and has enough available slots

  const sql = "SELECT available_slots FROM lessons WHERE lesson_id = ?";

  pool.query(sql, [lesson_id], (err, result) => {
    if (err) {
      console.error("Error checking lesson:", err.message);
      return res.status(500).json({ error: "Database Error" });
    }
    if (result.length === 0) {
      return res.status(404).json({ error: "Lesson not found" });
    }
    if (number_of_students > result[0].available_slots) {
      return res.status(400).json({ error: "Not enough slots available" });
    }
    // Insert new booking into the database

    const sql1 =
      "INSERT INTO bookings (lesson_id, student_name, number_of_students) VALUES (?, ?, ?)";

    pool.query(
      sql1,
      [lesson_id, student_name, number_of_students],
      (err, bookingResult) => {
        if (err) {
          console.error("Error creating bookings:", err.message);
          return res.status(500).json({ error: "Database Error" });
        }

        //Update available slots

        const sql2 =
          "UPDATE lessons SET available_slots = available_slots - ? WHERE lesson_id = ?";

        pool.query(sql2, [number_of_students, lesson_id], (err, result) => {
          if (err) {
            console.error("Error updating lesson:", err.message);
            return res.status(500).json({ error: "Database Error" });
          }
          res.status(201).json({
            id: bookingResult.insertId,
            message: `booking for lesson id ${lesson_id}, ${student_name} for ${number_of_students} number of students created successfully`,
          });
        });
      },
    );
  });
});

//GET request to see all available lessons

app.get("/lessons", (req, res) => {
  const sql = "SELECT * FROM lessons";

  pool.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching lessons:", err.message);
      return res.status(500).json({ error: "Database Error" });
    }
    res.status(200).json(result);
  });
});

// DELETE request to cancel booking

app.delete("/cancel-booking/:booking_id", (req, res) => {
  const { booking_id } = req.params;

  // Check if booking ID provided

  if (!booking_id) {
    return res.status(400).json({ error: "Booking ID required" });
  }

  // Find booking, lesson and number of students

  const sql =
    "SELECT lesson_id, number_of_students FROM bookings WHERE booking_id = ?";

  pool.query(sql, [booking_id], (err, result) => {
    if (err) {
      console.error("Error finding booking:", err.message);
      return res.status(500).json({ error: "Database Error " });
    }

    if (result.length === 0) {
      return res.status(404).json({ error: "Booking not found" });
    }

    // Delete booking from database

    const sql1 = "DELETE FROM bookings WHERE booking_id = ?";

    pool.query(sql1, [booking_id], (err, deleteResult) => {
      if (err) {
        console.error("Error cancelling booking:", err.message);
        return res.status(500).json({ error: "Database Error" });
      }

      // Add cancelled lesson spaces back to lesson

      const sql2 =
        "UPDATE lessons SET available_slots = available_slots + ? WHERE lesson_id = ?";

      pool.query(
        sql2,
        [result[0].number_of_students, result[0].lesson_id],
        (err, updateResult) => {
          if (err) {
            console.error("Error updating lesson:", err.message);
            return res.status(500).json({ error: "Database Error" });
          }
          res.status(200).json({ message: "Booking cancelled" });
        },
      );
    });
  });
});

//Start server

function main() {
  app.listen(PORT, () => {
    console.log(`Server works on http://localhost:${PORT}`);
  });
}
main();
