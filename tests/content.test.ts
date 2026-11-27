import { describe, expect, it } from "vitest";
import { en } from "../src/content/en";
import { pt } from "../src/content/pt";

const dictionaries = { pt, en };

describe.each(Object.entries(dictionaries))("conteúdo %s", (_lang, dict) => {
  it("tem experiências e projetos com ids únicos", () => {
    for (const list of [dict.experience.items, dict.projects.items]) {
      const ids = list.map((item) => item.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("usa apenas URLs válidas", () => {
    const hrefs = [
      ...dict.projects.items.flatMap((p) => (p.href ? [p.href] : [])),
      ...dict.experience.items.flatMap((e) => (e.organizationHref ? [e.organizationHref] : [])),
    ];
    for (const href of hrefs) expect(() => new URL(href)).not.toThrow();
  });

  it("não usa travessão longo", () => {
    expect(JSON.stringify(dict)).not.toContain("—");
  });

  it("não deixa o título maior que 70 caracteres", () => {
    expect(dict.meta.title.length).toBeLessThanOrEqual(70);
  });
});

describe("paridade entre idiomas", () => {
  it("mantém a mesma estrutura em pt e en", () => {
    expect(en.experience.items.map((i) => i.id)).toEqual(pt.experience.items.map((i) => i.id));
    expect(en.projects.items.map((i) => i.id)).toEqual(pt.projects.items.map((i) => i.id));
    expect(en.about.paragraphs).toHaveLength(pt.about.paragraphs.length);
    expect(en.nav.map((n) => n.id)).toEqual(pt.nav.map((n) => n.id));
  });
});
