import { isAxiosError } from "axios";
import type { ApiErrorBody } from "../types";

/**
 * A readable message from anything caught in a `catch` block: the API's
 * `{ message }` for an axios error, otherwise the error's own message.
 */
export const getErrorMessage = (error: unknown): string => {
  if (isAxiosError<ApiErrorBody>(error))
    return error.response?.data?.message || error.message;
  if (error instanceof Error) return error.message;
  return String(error);
};
