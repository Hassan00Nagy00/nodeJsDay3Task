// import asyncHandler from "express-async-handler";
import usersModel from "../models/users.model.js";
import errorHandlerCls from "../utils/errorHandlerCls.js";
import isValidObjectId from "mongoose";
import Joi from "joi";
import { catchErrors } from "../utils/catchErrorsWrapper.js";
import {
  checkToken,
  checkTokenFun,
  creatingToken,
} from "../middlewares/checkToken.js";
import { comparePassword, hashing } from "../utils/hashing.js";

export class UserController {
  getAllUsers = catchErrors(async (req, res, next) => {
    console.log("entered getAllUsers");
    let limit = Number(req.query.limit);
    let page = req.query.page;
    let skip = Number(page - 1) * limit;
    console.log("limit : ", limit, "page :", page);

    const query = { isActive: true };
    let usersPromise = usersModel
      .find()
      .skip((req.query.page - 1) * limit)
      .limit(req.query.limit);
    const totalPromise = usersModel.countDocuments(query);
    const [users, total] = await Promise.all([usersPromise, totalPromise]);

    if (!usersPromise || usersPromise.length == 0) {
      throw new errorHandlerCls(
        "couldnt find users with such constraints",
        400
      );
    }

    res.cookie("token", req.cookies.tokenData, {
      httpOnly: true,
      secure: false,
      maxAge: 24 * 60 * 60 * 1000,
      sameSite: "strict",
    });
    let successMEsssage = "Users fetched successfully";
    res.status(200).json({
      message: successMEsssage,
      details: {
        limit: limit,
        skippedItems: skip,
        totalItems: total,
      },
      users,
    });
  });
  getUser = catchErrors(async (req, res, next) => {
    console.log("Entered get user router");

    let idParam = req.params.id;
    if (idParam) {
      const parsedData = await usersModel.find({ _id: idParam });
      if (parsedData) {
        res
          .status(200)
          .json({ message: "fetched user successfully,", data: parsedData });
      } else {
        throw new errorHandlerCls("Couldnt find user", 404);
      }
    }
    throw new errorHandlerCls("id validation failed", 400);
  });
  postUser = catchErrors(async (req, res) => {
    let body = req.body;

    body = {
      username: body.username,
      email: body.email,
      role: body.role,
      password: body.password,
    };
    console.log(body);

    if (!body.username || !body.email || !body.password || !body.role) {
      throw new errorHandlerCls("Complete the user data...", 500);
    }
    let hashedPass = await hashing(body.password);
    body.password = hashedPass;
    const parsedData = await usersModel.create(body);
    if (!parsedData) {
      throw new errorHandlerCls("error in adding user", 400);
    }
    res
      .status(200)
      .json({ message: "Added user successfully", data: parsedData });
  });
  loginUser = catchErrors(async (req, res, next) => {
    let body = req.body;

    if (!body.email || !body.password) {
      throw new errorHandlerCls("Complete the login data...", 400);
    }
    const user = await usersModel.findOne({ email: body.email });
    if (!user) {
      throw new errorHandlerCls("User not found", 404);
    }
    console.log("isMatch : ", body.password, user.password);

    const isMatch = await comparePassword(user.password, body.password);
    console.log("isMatch : ", isMatch);

    let token = await creatingToken({
      name: user.username,
      id: user._id,
      role: user.role,
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      maxAge: 24 * 60 * 60 * 1000,
      sameSite: "strict",
    });
    res.status(200).json({ message: "Login successful", token });
  });
  putUser = catchErrors(async (req, res) => {
    let idParam = req.params.id;
    let body = req.body;
    console.log("reached put user");
    let hashedPass = await hashing(body.password);
    body.password = hashedPass;
    // let findUser = await usersModel.findById(idParam);
    let findUser = await usersModel.findOneAndReplace({ ـid: idParam }, body, {
      new: true,
      runValidators: true,
    });

    if (findUser) {
      let token = await creatingToken({
        name: findUser.username,
        id: findUser._id,
        role: findUser.role,
      });
      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        maxAge: 24 * 60 * 60 * 1000,
        sameSite: "strict",
      });
      res
        .status(200)
        .json({ message: "User updated successfully", user: findUser });
    } else {
      throw new errorHandlerCls("couldnt edit user data", 400);
    }
  });
  patchUser = catchErrors(async (req, res) => {
    let idParam = req.params.id;
    let body = req.body;

    let findUser = await usersModel.findByIdAndUpdate(idParam, body, {
      new: true,
      runValidators: true,
    });

    if (findUser) {
      res
        .status(200)
        .json({ message: "User updated successfully", user: body });
    } else {
      throw new errorHandlerCls("couldnt find user", 404);
    }
  });
  deletUser = catchErrors(async (req, res) => {
    let idParam = req.params.id;
    // let findUser = await usersModel.findById(idParam);
    let findUser = await usersModel.findByIdAndDelete(idParam);
    if (findUser) {
      res.status(200).json({ message: "User deleted successfully" });
    } else {
      throw new errorHandlerCls("couldnt delete user", 400);
    }
  });
}
