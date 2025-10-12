import errorHandlerCls from "./errorHandlerCls.js";

export const catchErrors = (fn) => {
  return async (req, res, next) => {
    return Promise.resolve()
      .then(() => fn(req, res, next))
      .catch((err) => {
        if (!(err instanceof Error)) {
          err = new errorHandlerCls(String(err));
        }
        next(err);
      });
  };
};
