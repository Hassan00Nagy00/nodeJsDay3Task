import Joi from "joi";

export const createUserJoiSchemaConstraints = Joi.object({
  username: Joi.string().min(3).max(20).required().messages({
    "string.base": "Make sure username is a string",
    "string.empty": "Make sure username is not empty",
    "string.min": "Make sure username has at least 3 characters",
    "string.max": "Make sure username has be less than 20 characters",
    "any.required": "Notice username is required",
  }),

  isApproved: Joi.string()
    .valid("true", "pending", "false")
    .default("pending")
    .required()
    .messages({
      "any.only": "Make sure isApproved has be one of: true, pending, false",
      "any.required": "Notice sApproved status is required",
    }),

  email: Joi.string().email().required().messages({
    "string.email": "Please provide a valid email.",
    "any.required": "Email is required.",
  }),

  role: Joi.string().valid("admin", "user").default("user").messages({
    "any.only": "Role must be either admin or user",
  }),

  password: Joi.string().min(6).required().messages({
    "string.min": "Password must be at least 6 characters long",
    "any.required": "Password is required",
  }),
});
export const updateUserJoiSchemaConstraints = Joi.object({
  username: Joi.string().min(3).max(20).required().messages({
    "string.base": "Make sure username is a string",
    "string.empty": "Make sure username is not empty",
    "string.min": "Make sure username has at least 3 characters",
    "string.max": "Make sure username has be less than 20 characters",
    "any.required": "Notice username is required",
  }),

  isApproved: Joi.string()
    .valid("true", "pending", "false")
    .default("pending")
    .required()
    .messages({
      "any.only": "Make sure isApproved has be one of: true, pending, false",
      "any.required": "Notice sApproved status is required",
    }),

  email: Joi.string().email().required().messages({
    "string.email": "Please provide a valid email.",
    "any.required": "Email is required.",
  }),

  role: Joi.string().valid("admin", "user").default("user").messages({
    "any.only": "Role must be either admin or user",
  }),

  password: Joi.string().min(6).required().messages({
    "string.min": "Password must be at least 6 characters long",
    "any.required": "Password is required",
  }),
}).min(2);
export const createPostJoiSchemaConstraints = Joi.object({
  title: Joi.string().min(3).max(100).required().messages({
    "string.base": "Title must be a string.",
    "string.empty": "Title cannot be empty.",
    "string.min": "Title must be at least 3 characters long.",
    "string.max": "Title cannot exceed 100 characters.",
    "any.required": "Title is required.",
  }),

  content: Joi.string().min(10).required().messages({
    "string.base": "Content must be a string.",
    "string.empty": "Content cannot be empty.",
    "string.min": "Content must be at least 10 characters long.",
    "any.required": "Content is required.",
  }),

  userId: Joi.string()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .required()
    .messages({
      "string.pattern.base": "User ID must be a valid Mongo ObjectId.",
      "any.required": "Post must belong to a user.",
    }),

  isApproved: Joi.string().valid("true", "false").required().messages({
    "any.only": "isApproved must be either 'true' or 'false'.",
    "any.required": "isApproved is required.",
  }),
});
export const updatePostJoiSchemaConstraints = Joi.object({
  title: Joi.string().min(3).max(100).required().messages({
    "string.base": "Title must be a string.",
    "string.empty": "Title cannot be empty.",
    "string.min": "Title must be at least 3 characters long.",
    "string.max": "Title cannot exceed 100 characters.",
    "any.required": "Title is required.",
  }),

  content: Joi.string().min(10).required().messages({
    "string.base": "Content must be a string.",
    "string.empty": "Content cannot be empty.",
    "string.min": "Content must be at least 10 characters long.",
    "any.required": "Content is required.",
  }),

  userId: Joi.string()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .required()
    .messages({
      "string.pattern.base": "User ID must be a valid Mongo ObjectId.",
      "any.required": "Post must belong to a user.",
    }),

  isApproved: Joi.string().valid("true", "false").required().messages({
    "any.only": "isApproved must be either 'true' or 'false'.",
    "any.required": "isApproved is required.",
  }),
});
