import jwt from "jsonwebtoken";
import errorHandlerCls from "../utils/errorHandlerCls.js";
import { catchErrors } from "../utils/catchErrorsWrapper.js";
export const creatingToken = catchErrors(async (data) => {
  let hashingVar = await jwt.sign(data, process.env.SIGNATURE, {
    expiresIn: "7d",
  });
  if (hashingVar) {
    return hashingVar;
  } else throw new errorHandlerCls("Error in hashing");
});
export const checkToken = catchErrors(async (req, res, next) => {
  console.log(
    "entered checktoken and req.cookies.token is : ",
    req.cookies.token
  );

  let check = jwt.verify(req.cookies.token, process.env.SIGNATURE);
  if (!check) {
    throw new errorHandlerCls("No matching token");
  } else {
    req.cookies.tokenData = check;
    next();
  }
});

export const checkTokenFun = async (data) => {
  let check = await jwt.verify(data, process.env.SIGNATURE);
  if (!check) {
    throw new errorHandlerCls("No matching token");
  } else {
    req.cookies.tokenData = check;
    return check;
  }
};
