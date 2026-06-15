import express from "express";
import multer from "multer";
import { createPost, deletePost, getAllPosts, getSinglePost, updatePost } from "../controllers/postController.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";


const postRouter = express.Router();

const upload = multer({
  dest: "uploads/",
});

postRouter.post("/create", isAuthenticated, upload.single("image"), createPost);

postRouter.get("/", getAllPosts);

postRouter.get("/:id", getSinglePost);

postRouter.put("/:id", isAuthenticated, updatePost);

postRouter.delete("/:id", isAuthenticated, deletePost);

export default postRouter;
