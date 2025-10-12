// export const globalErrorHAndler = (err, req, res, next) => {
//   if (err.isOperational) {
//     res
//       .status(err.statusCode)
//       .json({ status: err.status || 500, mesage: err.messsage });
//   } else {
//     console.log("unexpected Error");
//     res.status(500).json({ status: "Unexpected error", message: err });
//   }
// };
import errorHandlerCls from "./errorHandlerCls.js";

export const globalErrorHAndler = (err, req, res, next) => {
  console.error(`❌❌ Error: ${err.message}`, err.stack);
  let errorResponse = {
    message: err.message,
    // _message: err._message,
    status: err.status ? err.status : "Unknown error",
    name: err.name,
  };
  if (err.stack) {
    console.log("error have stack");

    const appStackLine = err.stack
      .split("\n")
      .find(
        (line) =>
          line.includes("src/") ||
          line.includes("controllers/") ||
          line.includes("routes/")
      );
    if (appStackLine) {
      errorResponse.source = appStackLine.trim();
    }
  }
  if (err.name == "validationError") {
    let firstErrKey = Object.keys(err.errors)[0];
    let fieldWithErrors = err.errors[firstErrKey];
    errorResponse.details = {
      path: fieldError?.properties?.path,
      type: fieldError?.properties?.type,
      value: fieldError?.properties?.value ?? null,
      message: fieldError?.properties?.message,
    };
    res.status(err.statusCode).json(errorResponse);
  }

  // mongoose cast error
  else if (err.name === "CastError") {
    errorResponse.details = {
      path: err.path,
      value: err.value,
      kind: err.kind,
      message: `Invalid value '${err.value}' for field '${err.path}'. Expected type: ${err.kind}.`,
    };
    res.status(err.statusCode || 400).json(errorResponse);
  }

  // mongoose duplicate key error
  else if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    const value = err.keyValue[field];
    errorResponse.details = {
      path: field,
      value,
      message: `Duplicate value '${value}' for field '${field}'. Please use another value.`,
    };
  }
  if (err.name === "JsonWebTokenError") {
    errorResponse.details = {
      message: "Invalid token. Please log in again.",
    };
  }
  if (err.name === "TokenExpiredError") {
    errorResponse.details = {
      message: "Your token has expired. Please log in again.",
    };
  }
  // custom error
  if (err instanceof errorHandlerCls) {
    return res.status(err.statusCode).json({
      ...errorResponse,
      from: "CustomErrorHandlerClass",
    });
  }

  return res.status(500).json({
    status: "error",
    message: err.message,
    errorSource: err.source,
    details: errorResponse,
  });
};
