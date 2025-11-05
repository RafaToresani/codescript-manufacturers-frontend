export interface ErrorResponse {
  success: boolean;
  statusCode: number;
  timestamp: string;
  path: string;
  message: string;
}