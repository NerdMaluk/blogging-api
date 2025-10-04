const request = require("supertest");
const app = require("../app");
const User = require("../models/User");

describe("Authentication Endpoints", () => {
  beforeAll(async () => {
    await User.deleteMany({});
  });

  describe("POST /auth/signup", () => {
    it("should sign up a new user", async () => {
      const response = await request(app).post("/auth/signup").send({
        first_name: "John",
        last_name: "Doe",
        email: "john.doe@example.com",
        password: "password123",
      });
      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty("token");
    });

    it("should not sign up a user with an existing email", async () => {
      await request(app).post("/auth/signup").send({
        first_name: "Jane",
        last_name: "Doe",
        email: "john.doe@example.com",
        password: "password123",
      });
      const response = await request(app).post("/auth/signup").send({
        first_name: "Jane",
        last_name: "Doe",
        email: "john.doe@example.com",
        password: "password123",
      });
      expect(response.status).toBe(400);
      expect(response.body.message).toBe("Email already exists");
    });
  });

  describe("POST /auth/login", () => {
    it("should log in an existing user", async () => {
      const response = await request(app).post("/auth/login").send({
        email: "john.doe@example.com",
        password: "password123",
      });
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("token");
    });

    it("should not log in with incorrect password", async () => {
      const response = await request(app).post("/auth/login").send({
        email: "john.doe@example.com",
        password: "wrongpassword",
      });
      expect(response.status).toBe(401);
      expect(response.body.message).toBe("Invalid credentials");
    });

    it("should not log in with unregistered email", async () => {
      const response = await request(app).post("/auth/login").send({
        email: "unregistered@example.com",
        password: "password123",
      });
      expect(response.status).toBe(401);
      expect(response.body.message).toBe("Invalid credentials");
    });
  });

  describe("POST /api/auth/register", () => {
    it("should register a user", async () => {
      const res = await request(app).post("/api/auth/register").send({
        first_name: "Test",
        last_name: "User",
        email: "testuser@example.com",
        password: "password123",
      });
      expect(res.statusCode).toEqual(201);
      expect(res.body.message).toBe("User registered successfully.");
    });
  });
});
