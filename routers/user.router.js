import express from "express";
import { UserController } from "../controllers/users.controller.js";
import {
  createUserJoiSchemaConstraints,
  updateUserJoiSchemaConstraints,
} from "../utils/joiValidation.js";
import { joiValidation } from "../middlewares/schemaValidation.js";
import { checkToken } from "../middlewares/checkToken.js";
const userRouter = express.Router();
const userController = new UserController();
userRouter.get("/", checkToken, userController.getAllUsers);
userRouter.get("/:id", userController.getUser);
userRouter.post(
  "/",
  joiValidation(createUserJoiSchemaConstraints),
  userController.postUser
);
userRouter.post("/login", userController.loginUser);
userRouter.put(
  "/:id",
  checkToken,
  joiValidation(updateUserJoiSchemaConstraints),
  userController.putUser
);
userRouter.patch(
  "/:id",
  checkToken,
  joiValidation(updateUserJoiSchemaConstraints),
  userController.patchUser
);
userRouter.delete("/:id", checkToken, userController.deletUser);
export default userRouter;
