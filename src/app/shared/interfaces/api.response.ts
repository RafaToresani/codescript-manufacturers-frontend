export interface ApiResponse<T> {
  message: string;
  count: number;
  searchCriteria?: string;
  results: T[];
}