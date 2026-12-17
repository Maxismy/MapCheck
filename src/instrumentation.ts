/**
 * Next.js server startup hook: fails fast on invalid production/Upstash configuration
 * before handling user traffic rather than throwing 500 on the first API request.
 */
export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { parseAndValidateRuntimeEnv } = await import('./lib/config/env');
    parseAndValidateRuntimeEnv();
  }
}
