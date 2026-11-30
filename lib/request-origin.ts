// Next may normalize a loopback URL to localhost. The HTTP Host still identifies
// the browser's actual destination; never trust X-Forwarded-Host here.
export function sameOrigin(request: Request) {
 const origin = request.headers.get("origin");
 if (!origin) return false;
 try {
  const source = new URL(origin);
  const destination = new URL(request.url);
  const host = request.headers.get("host") ?? destination.host;
  return source.origin === origin && source.protocol === destination.protocol && source.host === host;
 } catch { return false; }
}
