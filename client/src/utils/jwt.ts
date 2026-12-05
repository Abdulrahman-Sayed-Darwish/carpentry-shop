// Reads the expiry time from a JWT payload. This is NOT verification (the server does that);
// it only tells us whether it is worth refreshing before sending a request.
export function isTokenExpiringSoon(token: string, skewSeconds = 30): boolean {
  try {
    const payload = token.split(".")[1];
    const decoded = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/"))) as {
      exp?: unknown;
    };
    if (typeof decoded.exp !== "number") return true;
    return decoded.exp * 1000 - Date.now() < skewSeconds * 1000;
  } catch {
    return true; // unreadable token: treat it as expired
  }
}
