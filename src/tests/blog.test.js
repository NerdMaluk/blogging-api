const request = require("supertest");
const app = require("../app");
const Blog = require("../models/Blog");
const User = require("../models/User");

describe("Blog API", () => {
  let token;
  let userId;
  let blogId;

  const userPayload = {
    first_name: "Blog",
    last_name: "Tester",
    email: "blogtester@example.com",
    password: "password123",
  };

  beforeAll(async () => {
    await Blog.deleteMany({});
    await User.deleteMany({});
    // Cria usuário e obtém token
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

  it("should create a new blog post", async () => {
    const blogPayload = {
      title: "My First Blog",
      body: "This is the content of my first blog.",
    };
    const response = await request(app)
      .post("/api/blogs")
      .set("Authorization", `Bearer ${token}`)
      .send(blogPayload);

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("blog");
    blogId = response.body.blog._id;
  });

  it("should get all blogs", async () => {
    const response = await request(app)
      .get("/api/blogs")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body.blogs)).toBe(true);
  });

  it("should get a single blog by ID", async () => {
    const response = await request(app)
      .get(`/api/blogs/${blogId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("blog");
    expect(response.body.blog._id).toBe(blogId);
  });

  it("should update a blog post", async () => {
    const updatedPayload = {
      title: "Updated Blog Title",
      body: "Updated content.",
    };
    const response = await request(app)
      .put(`/api/blogs/${blogId}`)
      .set("Authorization", `Bearer ${token}`)
      .send(updatedPayload);

    expect(response.status).toBe(200);
    expect(response.body.blog.title).toBe(updatedPayload.title);
  });

  it("should delete a blog post", async () => {
    const response = await request(app)
      .delete(`/api/blogs/${blogId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Blog deleted successfully.");
  });

  afterAll(async () => {
    await Blog.deleteMany({});
    await User.deleteMany({});
  });
});
