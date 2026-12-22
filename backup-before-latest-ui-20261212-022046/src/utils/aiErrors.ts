import type { UiLanguage } from "../types";

export function formatAiErrorMessage(err: unknown, lang: UiLanguage): string {
  const raw = err instanceof Error ? err.message : String(err || "");
  const lower = raw.toLowerCase();

  if (
    lower.includes("high demand") ||
    lower.includes("503") ||
    lower.includes("unavailable") ||
    lower.includes("overloaded") ||
    lower.includes("resource_exhausted") ||
    lower.includes("429")
  ) {
    switch (lang) {
      case "ar":
        return "تشهد خدمة الذكاء الاصطناعي ضغطاً مؤقتاً الآن (ارتفاع مؤقت في الطلب). انتظر بضع ثوانٍ ثم أعد المحاولة.";
      case "es":
        return "El servicio de IA está experimentando una alta demanda temporal. Espera unos segundos e inténtalo de nuevo.";
      case "fr":
        return "Le service d'IA connaît actuellement une forte demande temporaire. Patientez quelques secondes puis réessayez.";
      default:
        return "The AI service is currently experiencing temporary high demand. Please wait a few seconds and try again.";
    }
  }

  return raw || (lang === "ar" ? "تعذّر إتمام العملية. حاول مجدداً." : "Request failed. Please try again.");
}
