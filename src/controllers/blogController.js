const Blog = require("../models/Blog");
const User = require("../models/User");
const { calculateReadingTime } = require("../utils/readingTime");

const createBlog = async (req, res) => {
  const { title, description, tags, body } = req.body;
  const author = req.user.userId; // Assuming user ID is stored in req.user after authentication

  try {
    const newBlog = new Blog({
      title,
      description,
      tags,
      body,
      author,
      state: "draft",
      read_count: 0,
      reading_time: calculateReadingTime(body),
      timestamp: new Date(),
    });

    await newBlog.save();
    res.status(201).json(newBlog);
  } catch (error) {
    res.status(500).json({ message: "Error creating blog", error });
  }
};

const updateBlog = async (req, res) => {
  const { id } = req.params;
  const { title, description, tags, body, state } = req.body;

  try {
    const blog = await Blog.findById(id);
    if (!blog || blog.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    blog.title = title || blog.title;
    blog.description = description || blog.description;
    blog.tags = tags || blog.tags;
    blog.body = body || blog.body;
    blog.state = state || blog.state;
    blog.reading_time = calculateReadingTime(blog.body);

    await blog.save();
    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ message: "Error updating blog", error });
  }
};

const deleteBlog = async (req, res) => {
  const { id } = req.params;

  try {
    const blog = await Blog.findById(id);
    if (!blog || blog.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await blog.remove();
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: "Error deleting blog", error });
  }
};

const getBlog = async (req, res) => {
  const { id } = req.params;

  try {
    const blog = await Blog.findById(id).populate(
      "author",
      "first_name last_name email"
    );
    if (!blog || blog.state === "draft") {
      return res.status(404).json({ message: "Blog not found" });
    }

    blog.read_count += 1;
    await blog.save();
    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving blog", error });
  }
};

const listPublishedBlogs = async (req, res) => {
  const {
    page = 1,
    limit = 20,
    author,
    title,
    tags,
    orderBy = "timestamp",
  } = req.query;

  try {
    const query = { state: "published" };
    if (author) query.author = author;
    if (title) query.title = { $regex: title, $options: "i" };
    if (tags) query.tags = { $in: tags.split(",") };

    const blogs = await Blog.find(query)
      .sort({ [orderBy]: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate("author", "first_name last_name email");

    const total = await Blog.countDocuments(query);
    res.status(200).json({ total, page: Number(page), blogs });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving blogs", error });
  }
};

const getUserBlogs = async (req, res) => {
  const author = req.user.userId; // Assuming user ID is stored in req.user after authentication
  const { page = 1, limit = 20, state } = req.query;

  try {
    const query = { author };
    if (state) query.state = state;

    const blogs = await Blog.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Blog.countDocuments(query);
    res.status(200).json({ total, page: Number(page), blogs });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving user blogs", error });
  }
};

const getBlogs = async (req, res) => {
  const { page = 1, limit = 20 } = req.query;

  try {
    const blogs = await Blog.find()
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate("author", "first_name last_name email");

    const total = await Blog.countDocuments();
    res.status(200).json({ total, page: Number(page), blogs });
  } catch (error) {
    res.status(500).json({ message: "Error retrieving blogs", error });
  }
};

module.exports = {
  createBlog,
  updateBlog,
  deleteBlog,
  getBlog,
  listPublishedBlogs,
  getUserBlogs,
  getBlogs,
};
