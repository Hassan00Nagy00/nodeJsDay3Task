import { catchErrors } from "../utils/catchErrorsWrapper.js";
import errorHandlerCls from "../utils/errorHandlerCls.js";

export const joiValidation = (schema) =>
  catchErrors(async (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      throw new errorHandlerCls(error, 400);
    }
    next();
  });
