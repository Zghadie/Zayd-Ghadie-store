const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../server");

describe("GET /products", () => {
  test("getAll to show all product", async () => {
    const response = await request(app).get("/products");

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);

    console.log("ghad0141@algonquinlive.com - getAll to show all product - 200 - PASSED");
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });
});