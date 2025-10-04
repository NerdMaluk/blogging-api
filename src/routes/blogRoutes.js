const express = require("express");
const router = express.Router();
const {
  createBlog,
  getBlogs,
  updateBlog,
  deleteBlog,
  getBlog,
} = require("../controllers/blogController");
const { authenticateToken } = require("../middleware/auth");

router.post("/", authenticateToken, createBlog);
router.get("/", getBlogs);
router.get("/:id", getBlog);
router.put("/:id", authenticateToken, updateBlog);
router.delete("/:id", authenticateToken, deleteBlog);

module.exports = router;
