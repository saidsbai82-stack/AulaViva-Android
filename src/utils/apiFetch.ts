import { Capacitor, CapacitorHttp } from "@capacitor/core";

/** Uses native HTTP only for AulaViva Render API calls on Android.
 * Firestore and all unrelated browser fetch requests remain untouched.
 */
export async function apiFetch(input: string, init: RequestInit = {}): Promise<Response> {
  const url = typeof input === "string" ? input : String(input);
  const isRenderApi = url.startsWith("https://aulaviva.onrender.com/api/");

  if (!Capacitor.isNativePlatform() || !isRenderApi) {
    return fetch(input, init);
  }

  // CapacitorHttp's native bridge accepts string/JSON bodies. Keep complex
  // bodies on the normal fetch path; video-file upload is handled separately.
  if (init.body != null && typeof init.body !== "string") {
    return fetch(input, init);
  }

  const headers: Record<string, string> = {};
  new Headers(init.headers).forEach((value, key) => { headers[key] = value; });
  const result = await CapacitorHttp.request({
    url,
    method: (init.method || (init.body == null ? "GET" : "POST")).toUpperCase(),
    headers,
    data: init.body == null ? undefined : init.body,
    responseType: "text",
    connectTimeout: 30000,
    readTimeout: 120000,
  });

  const responseHeaders = new Headers();
  Object.entries(result.headers || {}).forEach(([key, value]) => {
    if (typeof value === "string") responseHeaders.set(key, value);
    else if (Array.isArray(value)) responseHeaders.set(key, value.join(", "));
  });
  const responseBody = result.status === 204 || result.status === 205 || result.status === 304
    ? null
    : typeof result.data === "string" ? result.data : JSON.stringify(result.data ?? "");
  return new Response(responseBody, {
    status: result.status,
    headers: responseHeaders,
  });
}