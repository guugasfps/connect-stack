import type { PackageId } from "./whatsapp";

export type PackageDef = {
  id: PackageId;
  fullPrice: number;
  promoPrice: number;
};

export const PACKAGES: PackageDef[] = [
  { id: "basic", fullPrice: 1490, promoPrice: 200 },
  { id: "complete", fullPrice: 3490, promoPrice: 490 },
  { id: "advanced", fullPrice: 6490, promoPrice: 990 },
];

export function formatBRL(value: number, locale: string): string {
  return new Intl.NumberFormat(locale === "en" ? "en-US" : "pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
}
