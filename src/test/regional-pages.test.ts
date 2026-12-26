import { describe, expect, it } from "vitest";
import { REGIONAL_PAGES } from "@/lib/regionalPages";

describe.each(REGIONAL_PAGES)("regional commercial rules: $path", page => {
  const faqText = page.faq.map(f => f.a).join(" ");
  it("uses the official lead time without the old range", () => {
    expect(page.faq[0].a).toContain("a partir de 10 dias úteis");
    expect(faqText).not.toMatch(/5\s*(a|–|-)\s*15/);
  });
  it("offers measurement only after approval of the quotation", () => {
    expect(page.faq[1].a).toContain("gratuita somente após a aprovação do orçamento");
    expect(page.faq[1].a).toContain("medição no local após a aprovação do orçamento");
    expect(page.faq[1].a).not.toContain("laser");
  });
  it("treats the protective film as a separately sold addition", () => {
    expect(page.faq[2].a).toContain("adicional vendido à parte");
    expect(page.faq[2].a).toContain("pode ser adicionada ao projeto");
    expect(page.faq[2].a).not.toMatch(/inclusa|grátis/);
  });
  it("keeps structured answers consistent with visible answers", () => {
    const schema = page.jsonLd[1] as { mainEntity: { acceptedAnswer: { text: string } }[] };
    expect(schema.mainEntity.map(f => f.acceptedAnswer.text)).toEqual(page.faq.map(f => f.a));
  });
});