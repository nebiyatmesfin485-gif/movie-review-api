Movie Review REST API

A simple REST API built using Node.js core modules (http and fs) without using any external frameworks like Express. This project performs full CRUD operations for managing movie records.

Features

Create a new movie

Retrieve all movies

Retrieve a single movie by ID

Update an existing movie

Delete a movie

Store data in a local JSON file

Technologies Used

Node.js

http module

fs module

JSON file for data storage

Project Structure

movie-review-api/
├── server.js
├── movies.json
└── package.json

Installation

Clone the repository:

git clone https://github.com/your-username/movie-review-api.git

Navigate to the project folder:

cd movie-review-api

Install dependencies (creates package configuration):

npm install

Running the Application

Start the server using:

node server.js

The server will run at:

http://localhost:3000

API Endpoints

Get All Movies

Method: GET

URL: /movies

Get a Movie by ID

Method: GET

URL: /movies/:id

Add a New Movie

Method: POST

URL: /movies

Sample Request Body:

{
  "title": "Inception",
  "director": "Christopher Nolan",
  "year": 2010,
  "genre": "Science Fiction",
  "rating": 9
}

Update a Movie

Method: PUT

URL: /movies/:id

Sample Request Body:

{
  "rating": 10
}

Delete a Movie

Method: DELETE

URL: /movies/:id

Sample Response

{
  "id": 1,
  "title": "Inception",
  "director": "Christopher Nolan",
  "year": 2010,
  "genre": "Science Fiction",
  "rating": 9
}

Testing Tools

You can test the API using:

Postman

Thunder Client (VS Code extension)

cURL

Browser (for GET requests)

Assignment Requirements Covered

Uses only Node.js core modules

Implements CRUD operations

Stores data in a JSON file

Uses proper HTTP methods

Does not use Express or any external framework

Author

Your Name

License

This project is created for educational purposes.

