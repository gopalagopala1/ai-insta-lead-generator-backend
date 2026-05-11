import { Response } from "express";

type SuccessResponseArgs<T> = {
  res: Response;
  message: string;
  data?: T;
  statusCode?: number;
};

type ErrorResponseArgs = {
  res: Response;
  message: string;
  statusCode?: number;
  errors?: unknown;
};

export const successResponse = <T>({
  res,
  message,
  data,
  statusCode = 200
}: SuccessResponseArgs<T>) => {
  return res.status(statusCode).json({
    success: true,
    message,
    ...(data !== undefined ? { data } : {})
  });
};

export const errorResponse = ({
  res,
  message,
  statusCode = 500,
  errors
}: ErrorResponseArgs) => {
  return res.status(statusCode).json({
    success: false,
    message,
    ...(errors !== undefined ? { errors } : {})
  });
};
