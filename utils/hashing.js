import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { catchErrors } from "./catchErrorsWrapper.js";
import errorHandlerCls from "./errorHandlerCls.js";

export const hashing = async (data) => {
  return await bcrypt.hash(data, 10);
};
export const comparePassword = catchErrors(async (DBData, incomingData) => {
  let comparing = await bcrypt.compare(incomingData, DBData);
  if (comparing) return true;
  console.log("loginFailed");

  throw new errorHandlerCls("Password mismatch", 401);
});
