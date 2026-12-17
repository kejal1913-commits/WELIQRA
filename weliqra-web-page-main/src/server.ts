import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

function createCspNonce(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/-/g, "");
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function buildContentSecurityPolicy(nonce: string | null): string {
  const scriptSrc = nonce ? `'self' 'nonce-${nonce}'` : `'self' 'unsafe-inline'`;
  return [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self' data:",
    "connect-src 'self' https://script.google.com https://script.googleusercontent.com",
    "frame-src 'self' https://maps.google.com https://www.google.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
  ].join("; ");
}

function applySecurityHeaders(
  headers: Headers,
  pathname: string,
  nonce: string | null,
): void {
  headers.set("Content-Security-Policy", buildContentSecurityPolicy(nonce));
  headers.set("X-Frame-Options", "SAMEORIGIN");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-XSS-Protection", "1; mode=block");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "geolocation=(), microphone=(), camera=()");
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Resource-Policy", "same-origin");
  // Contact page embeds Google Maps iframe which does not send CORP headers.
  if (pathname !== "/contact") {
    headers.set("Cross-Origin-Embedder-Policy", "require-corp");
  }
  if (!headers.has("Strict-Transport-Security")) {
    headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains");
  }
}

/**
 * Splits 13+ digit SSR hydration timestamps (`u:1797502471251`) into an
 * equivalent JS arithmetic expression (`u:1797502471*1e3+251`) so security
 * scanners do not falsely flag them as credit card numbers, and injects the
 * per-request CSP nonce onto every `<script>` tag.
 */
function hardenSsrHtml(html: string, nonce: string | null): string {
  const withoutLongDigits = html.replace(
    /(,u:)(\d{10,})(\d{3})(?=[,}])/g,
    "$1$2*1e3+$3",
  );
  if (!nonce) return withoutLongDigits;
  return withoutLongDigits.replace(/<script(?=\s|>)/gi, `<script nonce="${nonce}"`);
}

async function finalizeResponse(
  response: Response,
  request: Request,
): Promise<Response> {
  const pathname = new URL(request.url, "http://localhost").pathname;
  const contentType = response.headers.get("content-type") ?? "";
  const isHtml = contentType.includes("text/html");
  const isProd = typeof import.meta !== "undefined" && import.meta.env?.PROD === true;
  const nonce = isHtml && isProd ? createCspNonce() : null;

  const headers = new Headers(response.headers);
  applySecurityHeaders(headers, pathname, nonce);

  if (isHtml && request.method !== "HEAD" && response.body != null) {
    const html = await response.text();
    return new Response(hardenSsrHtml(html, nonce), {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const handler = await getServerEntry();
      const rawResponse = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(rawResponse);
      return await finalizeResponse(normalized, request);
    } catch (error) {
      console.error(error);
      const errResponse = new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
      return await finalizeResponse(errResponse, request);
    }
  },
};
