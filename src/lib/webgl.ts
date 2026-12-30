/**
 * Safely checks whether the current browser environment supports WebGL2 or WebGL1.
 * Returns false during SSR or when hardware/software context creation is blocked.
 */
export function isWebGLSupported(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl2 = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false });
    if (gl2) {
      return true;
    }
    const gl1 =
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl1);
  } catch {
    return false;
  }
}
