// import asyncHandler from "express-async-handler";
import errorHandlerCls from "../utils/errorHandlerCls.js";
import isValidObjectId from "mongoose";
import { postsModel } from "../models/posts.model.js";
import Joi from "joi";
import { catchErrors } from "../utils/catchErrorsWrapper.js";

export class PostController {
  getAllPosts = catchErrors(async (req, res, next) => {
    console.log("entered getAllPosts");
    let limit = Number(req.query.limit);
    let page = req.query.page;
    let skip = Number(page - 1) * limit;
    const query = { isActive: true };
    let postsPromise = postsModel.find().skip(skip).limit(limit);
    const totalPromise = postsModel.countDocuments(query);
    const [posts, total] = await Promise.all([postsPromise, totalPromise]);

    if (!posts) {
      throw new errorHandlerCls("couldnt attach posts", 400);
    }

    res.status(200).json({
      message: "Posts fetched successfully",
      details: {
        limit: limit,
        skippedItems: skip,
        totalItems: total,
      },
      postss: posts,
    });
  });
  getPost = catchErrors(async (req, res, next) => {
    console.log("Entered get post router");

    let idParam = req.params.id;
    if (isValidObjectId(idParam)) {
      const parsedData = await postsModel.find({ id: idParam });
      if (parsedData) {
        res
          .status(200)
          .json({ message: "fetched post successfully,", data: parsedData });
      } else {
        throw new errorHandlerCls("Couldnt find post", 404);
      }
    }
    throw new errorHandlerCls("id validation failed", 400);
  });
  postPost = catchErrors(async (req, res) => {
    let body = req.body;

    body = {
      postname: body.postname,
      email: body.email,
      role: body.role,
      id: body.id,
    };
    if (!body.postname || !body.email || !body.password || !body.role) {
      throw new errorHandlerCls("Complete the post data...", 500);
    }
    const parsedData = await postsModel.create(body);
    if (!parsedData) {
      throw new errorHandlerCls("error in adding post", 400);
    }
    res
      .status(200)
      .json({ message: "Added post successfully", data: parsedData });
  });
  putPost = catchErrors(async (req, res) => {
    let idParam = req.params.id;
    let body = req.body;
    if (!isValidObjectId(idParam)) {
      throw new errorHandlerCls("isValidObjectId detected error");
    }
    let findPost = await postsModel.findOneAndReplace(
      { id: idParam },
      { new: true, runValidators: true }
    );

    if (findPost) {
      res
        .status(200)
        .json({ message: "Post updated successfully", post: body });
    } else {
      res.status(400).json({ message: err });
      throw new errorHandlerCls("couldnt edit post data", 400);
    }
  });
  patchPost = catchErrors(async (req, res) => {
    let idParam = req.params.id;
    let body = req.body;
    if (!isValidObjectId(idParam)) {
      throw new errorHandlerCls("isValidObjectId detected error");
    }
    let findPost = await postsModel
      .findByIdAndUpdate(idParam, body, { new: true, runValidators: true })
      .catch((err) => res.status(400).json({ messsage: err }));
    if (findPost) {
      res
        .status(200)
        .json({ message: "Post updated successfully", post: body });
    } else {
      throw new errorHandlerCls("couldnt find post", 404);
    }
  });
  deletPost = catchErrors(async (req, res) => {
    let idParam = req.params.id;
    if (!isValidObjectId(idParam)) {
      throw new errorHandlerCls("isValidObjectId detected error");
    }
    let findPost = await postsModel.findByIdAndDelete({ id: idParam });
    if (findPost) {
      res.status(200).json({ message: "Post deleted successfully" });
    } else {
      throw new errorHandlerCls("couldnt delete post", 400);
    }
  });
}
