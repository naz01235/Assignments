CREATE DATABASE IF NOT EXISTS music_lessons;
USE music_lessons;

CREATE TABLE IF NOT EXISTS lessons (
lesson_id INT AUTO_INCREMENT PRIMARY KEY,
instrument VARCHAR (120) NOT NULL,
lesson_date DATE NOT NULL,
lesson_time TIME NOT NULL,
max_students INT NOT NULL,
available_slots INT NOT NULL,
CHECK (max_students > 0),
CHECK (available_slots >= 0),
CHECK (available_slots <= max_students)
);

CREATE TABLE IF NOT EXISTS bookings (
booking_id INT AUTO_INCREMENT PRIMARY KEY,
lesson_id INT NOT NULL,
student_name VARCHAR(300) NOT NULL,
number_of_students INT NOT NULL,
FOREIGN KEY (lesson_id) REFERENCES lessons (lesson_id),
CHECK (number_of_students > 0)
);
