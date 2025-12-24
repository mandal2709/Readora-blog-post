import { Router } from "express";
const router = Router();

import { createBlog, getAllBlogs, updateBlog, deleteBlog } from "../controllers/blogController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

router.route("/create").post(authMiddleware, createBlog);
router.route("/getallblogs").get(getAllBlogs);
router.route("/update/:id").put(authMiddleware, updateBlog);
router.route("/delete/:id").delete(authMiddleware, deleteBlog);
export default router;