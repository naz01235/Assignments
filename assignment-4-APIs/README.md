# Assignment 4 APIs

## Music Lessons API

My API will allow users to book music lessons, view available lesson times, and cancel lessons if needed. Every booking will include the student's name, lesson date and time, the number of students attending and the instrument they are learning. My API will keep track of available lesson slots and maximum number of students each lesson can hold.

I used `Node.js`, `Express.js`, `MySQL`, `MySQL2`, `dotenv`, `Postman`, and `DBeaver`

To run my API you can clone this repository and run `npm install` and create a `.env` file and use the `.env.example`, filling it in with your own username and password.

Grab my files `music_lessons.sql` and `music_lessons_insert.sql` to run on DBeaver, or whatever you prefer!

Run the API with `node music-lessons-API.js`

### The API has 3 endpoints:

http://localhost:5050 is where my API will run and you can use Postman to test the API endpoints

#### POST - /bookings - creates new bookings

http://localhost:5050/bookings

Example of request body:

```
{
  "lesson_id": 1,
  "student_name": "Lisa Simpson",
  "number_of_students": 1
}
```

Example of successful response (201 Created):

`
{
  "id": 1,
  "message": "booking for lesson id 1, Lisa Simpson for 1 number of students created successfully"
}`

Error responses: 400, 404 and 500

#### GET - /lessons - retrieves available lessons

http://localhost:5050/lessons

Example of successful response (200 OK):

```
[{
  "lesson_id": 1,
  "instrument": "Guitar",
  "lesson_date": "2026-09-17",
  "lesson_time": "13:00:00",
  "max_students": 5,
  "available_slots": 5
}]
```

Error responses: 500

#### DELETE - /cancel-booking/:booking_id - cancels an existing booking

http://localhost:5050/cancel-booking/1

Example of successful response (200 OK):

`
{
  "message": "Booking cancelled"
}`

Error responses: 404 and 500

Status codes:

200 - request successful

201 - booking created successfully

400 - bad request: missing information, not enough spaces, or invalid student number

404 - lesson/booking does not exist

500 - database error

### Database Queries:

`SELECT` – retrieves lesson information and checks available spaces

`INSERT` – creates new bookings

`UPDATE` – reduces available spaces when bookings are made and restores spaces when bookings are cancelled

`DELETE` – removes cancelled bookings





