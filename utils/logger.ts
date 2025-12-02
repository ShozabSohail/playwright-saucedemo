export function log(message: string) {
  const ts = new Date().toISOString();
  // Keep logs simple and timestamped
  // eslint-disable-next-line no-console
  console.log(`[${ts}] ${message}`);
}
