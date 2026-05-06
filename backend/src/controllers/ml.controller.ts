import { Request, Response, NextFunction } from "express";
import { mlClient } from "../integrations/mlClient";
import { ApiError } from "../utils/ApiError";

export const checkMlHealth = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const response = await mlClient.get("/health");

    res.status(200).json({
      success: true,
      message: "ML service is reachable",
      mlService: response.data
    });
  } catch (error) {
    next(new ApiError(503, "ML service is unavailable"));
  }
};