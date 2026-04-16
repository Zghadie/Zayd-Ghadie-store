-- team projecthes sa

This project is a backend API built using Node.js, Express, and MongoDB Atlas. The application manages product data for a store and supports CRUD operations.

-- feturing 
- Create products
- Retrieve all products (GetAll)
- Store data in MongoDB Atlas
- REST API using Express

-- test
A test was created using Jest and Supertest to verify the GetAll endpoint. The test checks:
- Status code (200)
- Response format (array of products)

The test is executed using:
npm test

An automate.js script was also created to run the test script.

-- Technology used
- Node.js
- Express
- MongoDB Atlas
- Mongoose
- Jest
- Supertest