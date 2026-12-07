export const WHATSAPP_E164 = "5511985135950";
export const WHATSAPP_DISPLAY = "+55 11 98513-5950";

export type PackageId = "basic" | "complete" | "advanced";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(message)}`;
}
