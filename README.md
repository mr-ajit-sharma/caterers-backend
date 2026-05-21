# Catering Search Platform - Backend

A simple REST API for managing and searching caterers built using Node.js, Express, and MongoDB/JSON.

---

## Features

- Get all caterers
- Get caterer by ID
- Add new caterer
- Basic validation
- RESTful API structure
- MongoDB or JSON storage support

---

## Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose (or JSON file)
- dotenv
- cors

---

## Project Structure

backend/
│
├── models/
│ └── Caterer.js
│
├── routes/
│ └── catererRoutes.js
│
├── controllers/
│ └── catererController.js
│
├── data/
│ └── caterers.json
│
├── server.js
├── package.json
└── .env

---

## Installation

### 1. Clone Repository

```bash
git clone https://github.com/mr-ajit-sharma/caterers-backend
cd backend
2. Install Dependencies
npm install
3. Configure Environment Variables

Create a .env file:

PORT=8000
MONGO_URI=your_mongodb_connection_string
4. Run Server
npm run dev

Server will run on:

http://localhost:8000
API Endpoints
GET All Caterers
GET /api/caterers
Sample Response
[
  {
    "id": 1,
    "name": "Royal Caterers",
    "location": "Mumbai",
    "pricePerPlate": 450,
    "cuisines": ["Indian", "Chinese"],
    "rating": 4.5
  }
]
GET Caterer By ID
GET /api/caterers/:id
Example
GET /api/caterers/1
POST New Caterer
POST /api/caterers
Request Body
{
  "name": "Food Fiesta",
  "location": "Pune",
  "pricePerPlate": 550,
  "cuisines": ["South Indian", "Punjabi"],
  "rating": 4.2
}
Validation Rules
Name is required
Location is required
pricePerPlate must be a number
cuisines must be an array
rating must be between 1 and 5
Sample Caterer Schema
const catererSchema = new mongoose.Schema({
  name: String,
  location: String,
  pricePerPlate: Number,
  cuisines: [String],
  rating: Number,
});
Scripts
Start Production Server
npm start
Start Development Server
npm run dev
Future Improvements
Authentication & Authorization
Pagination
Advanced filters
Image upload support
Search by cuisine/location
Sorting by rating and price

Author
Ajit Sharma