import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Post title is required"],
      minlength: [3, "Title must be at least 3 characters"],
      trim: true,
    },
    content: {
      type: String,
      required: [true, "Post content is required"],
      minlength: [10, "Content must be at least 10 characters"],
      trim: true,
    },
    // عملنا هنا reference بين post و user
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // اسم الموديل اللي عامل بيه userSchema
      required: [true, "Post must belong to a user"],
    },
    isApproved: {
      type: String,
      required: [true, "Username is required"],
      trim: true,
      enum: ["true", "false"],
    },
  },

  {
    timestamps: true, // بيضيف createdAt و updatedAt تلقائي
  }
);

// ممكن نعمل هنا middleware لتسجيل أي حدث (اختياري)
postSchema.index({ title: true });
export const postsModel = mongoose.model("Post", postSchema);
