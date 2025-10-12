import express from "express";
import { PostController } from "../controllers/posts.controller.js";
import { joiValidation } from "../middlewares/schemaValidation.js";
import {
  createUserJoiSchemaConstraints,
  updateUserJoiSchemaConstraints,
} from "../utils/joiValidation.js";
import { checkToken } from "../middlewares/checkToken.js";
const postsRouter = express.Router();
const postController = new PostController();
postsRouter.get("/", postController.getAllPosts);
postsRouter.get("/:id", postController.getPost);
postsRouter.post(
  "/",
  joiValidation(createUserJoiSchemaConstraints),
  postController.postPost
);
postsRouter.put(
  "/:id",
  joiValidation(updateUserJoiSchemaConstraints),
  postController.putPost
);
postsRouter.patch(
  "/:id",
  joiValidation(updateUserJoiSchemaConstraints),
  postController.patchPost
);
postsRouter.delete("/:id", checkToken, postController.deletPost);
export default postsRouter;
