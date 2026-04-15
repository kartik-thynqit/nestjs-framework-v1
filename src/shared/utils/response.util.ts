export function buildResponse<T>(data: T) {
  return {
    success: true,
    timestamp: new Date().toISOString(),
    data,
  };
}
