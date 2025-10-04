const request = require("supertest");
const app = require("../app");
const User = require("../models/User");

describe("User API", () => {
  let token;
  let userId;
  const userPayload = {
    first_name: "John",
    last_name: "Doe",
    email: "john.doe@example.com",
    password: "password123",
  };

  beforeAll(async () => {
    await User.deleteMany({});
    // Realize login após cadastro para obter o token, se necessário
    const signupRes = await request(app)
      .post("/api/auth/register")
      .send(userPayload);
    userId = signupRes.body.user ? signupRes.body.user._id : undefined;
    const loginRes = await request(app).post("/auth/login").send({
      email: userPayload.email,
      password: userPayload.password,
    });
    token = loginRes.body.token;
  });

  it("should retrieve user information", async () => {
    const response = await request(app)
      .get(`/api/users/${userId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("user");
    expect(response.body.user.first_name).toBe(userPayload.first_name);
  });

  it("should update user information", async () => {
    const updatedPayload = {
      first_name: "Jane",
      last_name: "Doe",
    };

    const response = await request(app)
      .put(`/api/users/${userId}`)
      .set("Authorization", `Bearer ${token}`)
      .send(updatedPayload);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("user");
    expect(response.body.user.first_name).toBe(updatedPayload.first_name);
  });

  it("should return 404 for non-existing user", async () => {
    const response = await request(app)
      .get("/api/users/non-existing-id")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(404);
  });

  afterAll(async () => {
    await User.deleteMany({});
  });
});
