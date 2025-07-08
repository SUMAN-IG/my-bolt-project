// Global error handler utility
export const handleError = (error: unknown, context: string) => {
  console.error(`Error in ${context}:`, error);
  
  // In production, you might want to send errors to a logging service
  if (import.meta.env.PROD) {
    // Example: sendToLoggingService(error, context);
  }
};

// Safe function wrapper
export const safeExecute = <T>(
  fn: () => T,
  fallback: T,
  context: string = 'unknown'
): T => {
  try {
    return fn();
  } catch (error) {
    handleError(error, context);
    return fallback;
  }
};

// Safe async function wrapper
export const safeExecuteAsync = async <T>(
  fn: () => Promise<T>,
  fallback: T,
  context: string = 'unknown'
): Promise<T> => {
  try {
    return await fn();
  } catch (error) {
    handleError(error, context);
    return fallback;
  }
};