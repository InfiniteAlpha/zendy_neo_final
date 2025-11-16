// Exponential backoff retry for async functions

export async function retryWithBackoff(fn: () => Promise<any>, maxAttempts = 3) {
  let attempt = 0;
  let delay = 2000;
  while (attempt < maxAttempts) {
    try {
      return await fn();
    } catch (e) {
      attempt++;
      if (attempt >= maxAttempts) throw e;
      await new Promise(res => setTimeout(res, delay));
      delay *= 2;
    }
  }
}