/**
 * Format a time to a string with the format HH:MM
 * @param time - The time to format
 * @returns The formatted time
 */
export const formatTime = (time: number): string => {
  return new Date(time * 1000).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
}