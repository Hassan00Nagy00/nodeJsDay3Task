import express from "express";
import userRouter from "./routers/user.router.js";
import { dbConnection } from "./cconnection/mongoose.js";
import { globalErrorHAndler } from "./utils/globalErrorHAndler.js";
import postsRouter from "./routers/posts.router.js";
import dotend from "dotenv";
import { limiter } from "./middlewares/rateLimiter.js";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import hpp from "hpp";
import ExpressMongoSanitize from "express-mongo-sanitize";
const app = express();
dotend.config();
let PORT = process.env.PORT;
app.use(express.json());
app.use(cookieParser());
dbConnection();
app.use(limiter);
// app.use((req, res, next) => {
//   req.query = { ...req.query };
//   console.log("req.query is :", req.query);
//   next();
// });
// app.use(
//   ExpressMongoSanitize({
//     allowDots: false,
//   })
// );
app.use(helmet());

app.use(hpp());

app.use("/users/", userRouter);
app.use("/posts/", postsRouter);

app.use(globalErrorHAndler);
app.listen(PORT, () => {
  console.log("process.env.PORT : ", PORT);

  console.log(`Server is running on port 3000`);
});
