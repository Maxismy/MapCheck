import crypto from 'node:crypto';

export type LogLevel = 'info' | 'warn' | 'error';

export function createRequestId(): string {
  return crypto.randomUUID();
}

const SENSITIVE_KEY_RE = /key|token|secret|password|authorization/i;

function scrubSecretString(raw: string): string {
  return raw
    .replace(/AIza[0-9A-Za-z_-]{20,}/g, '[REDACTED_API_KEY]')
    .replace(/Bearer\s+[^\s"']+/gi, 'Bearer [REDACTED]')
    .replace(/([?&](?:key|token|secret|password)=)[^&\s"']+/gi, '$1[REDACTED]');
}

function sanitizeValue(value: unknown, depth = 0): unknown {
  if (typeof value === 'string') {
    return scrubSecretString(value);
  }
  if (depth >= 4 || value === null || typeof value !== 'object') {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeValue(item, depth + 1));
  }
  return sanitizeFields(value as Record<string, unknown>, depth + 1);
}

function sanitizeFields(
  fields: Record<string, unknown>,
  depth = 0,
): Record<string, unknown> {
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(fields)) {
    if (SENSITIVE_KEY_RE.test(key)) {
      clean[key] = '[REDACTED]';
      continue;
    }
    clean[key] = sanitizeValue(value, depth);
  }
  return clean;
}

export function logEvent(
  level: LogLevel,
  event: string,
  fields: Record<string, unknown> = {},
): void {
  const entry = {
    ts: new Date().toISOString(),
    level,
    event,
    ...sanitizeFields(fields),
  };

  if (level === 'error') {
    console.error(JSON.stringify(entry));
  } else if (level === 'warn') {
    console.warn(JSON.stringify(entry));
  } else if (process.env.NODE_ENV !== 'test') {
    console.info(JSON.stringify(entry));
  }
}
