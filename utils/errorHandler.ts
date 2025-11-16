// Generic error handler for audio, permissions, network, quota, device

export function handleError(error: any, context?: string): string {
  if (!error) return 'Unknown error';
  if (error.status === 'permission_denied') {
    return 'Audio permission not granted. Enable audio in device settings.';
  }
  if (error.message?.includes('network')) {
    return 'Network issue: Unable to load audio. Please check connection.';
  }
  if (error.message === 'device_incompatible') {
    return 'Audio playback not supported on this device.';
  }
  if (error.message?.includes('quota')) {
    return 'Session quota reached: Upgrade to premium for unlimited access.';
  }
  if (context) return `[${context}] ${error.message || error}`;
  return error.message || String(error);
}