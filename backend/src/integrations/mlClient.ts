import axios from "axios";
import { env } from "../config/env";

export const mlClient = axios.create({
  baseURL: env.ML_SERVICE_URL,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json"
  }
});