# 09 - SEO técnico e compartilhamento social

**Nota: 4,5 / 10**

Base: HTML renderizado em http://localhost:3003 (49 KB), `src/app/layout.tsx`, `src/app/page.tsx`, `public/`, `next.config.ts`.

## O que está bom

- `lang="pt-BR"` correto (layout.tsx:70).
- Title e description presentes, description com UFBA, NestJS, TypeScript e Aries Lab (layout.tsx:19-21). Tamanho da description (~170 caracteres) é um pouco longo, mas aceitável.
- Open Graph básico e `twitter:card` definidos, `og:locale=pt_BR`.
- `theme-color` e `color-scheme` via `viewport` (certo para Next 16).
- Marcos semânticos presentes: `<main>`, `<nav>`, `<aside>`, `<section id>`.
- Conteúdo indexável: todo o texto vem no HTML do servidor (SSR/estático). Só um Client Component pequeno (`Effects`), pouco JS.
- Fonte Inter via `next/font` com `display: swap`, preload automático e self-hosted, sem CLS de fonte relevante.
- Links externos com `rel="noopener noreferrer"`. Links de âncora internos funcionam.
- Página única e leve: LCP/INP/CLS provavelmente bons.

## Problemas por gravidade

1. **Nenhum heading no documento (crítico).** O HTML não tem `<h1>`, `<h2>` ou `<h3>`. Nome está em `<div class="name">` (page.tsx:13), seções em `<div class="section-label">` (3x), cargos em `<div class="exp-title">` (4x), projetos em `<div class="proj-name">` (5x). Buscadores e leitores de tela perdem toda a estrutura, e o nome "Rafael Vieira" nunca aparece como título de página.
2. **Sem imagem Open Graph/Twitter (alto).** `summary_large_image` está declarado (layout.tsx:48) mas não há `og:image` nem `twitter:image`. Não existe `opengraph-image` em `src/app` (404 em /opengraph-image.png). No LinkedIn e WhatsApp o link sai sem preview visual, e o Twitter pode ignorar o card grande.
3. **`metadataBase` ausente e domínio não verificado (alto).** Não há `metadataBase` no layout. `og:url` aponta para `https://rafaelvieira.dev` (layout.tsx:42), e o e-mail usa `contato@rafaelvieira.dev` (page.tsx:39). Não consigo confirmar na máquina local que o domínio está registrado ou apontado para o deploy. Se não estiver, o link social, o canonical e o e-mail de contato quebram. Sem `metadataBase`, qualquer URL relativa de imagem gera erro ou resolve para localhost em build.
4. **Sem canonical (médio).** Não há `<link rel="canonical">`; falta `alternates.canonical`. Com `og:url` fixo e possíveis acessos via `www`, `http` ou domínio da Vercel, há risco de conteúdo duplicado.
5. **Sem robots.txt e sem sitemap.xml (médio).** Ambos retornam 404. Sem `robots`, o crawler assume tudo liberado (ok), mas sem sitemap e sem referência a ele, a indexação do domínio novo é mais lenta. Também falta `<meta name="robots" content="index,follow">` explícito (opcional).
6. **Sem JSON-LD `Person` (médio).** Nenhum `application/ld+json`. Perde-se a chance de associar nome, UFBA, cargo, GitHub e LinkedIn ao knowledge graph, que ajuda muito em busca por nome.
7. **Favicon: `fill` inválido e sem formatos de fallback (médio).** `public/favicon.svg` tem `fill="#fffffffffffffffffffffffffffff"` (valor inválido). Navegadores caem para preto, invisível em aba escura. Além disso não há `favicon.ico` (404), nem `apple-touch-icon.png` (404), nem ícones PWA/manifest. iOS e o Google Search usam esses arquivos.
8. **Title e keywords pouco alinhados à busca de recrutadores (médio).** O title "Rafael Vieira · Backend Developer" não traz NestJS, Salvador nem UFBA. A tag `keywords` é ignorada pelo Google (layout.tsx:22-35), sem custo, mas sem valor. Falta a palavra "Salvador" ou "Bahia" em qualquer lugar do HTML, e o termo "desenvolvedor backend" em português (o texto usa "Backend Developer" e "back-end"). O sinal de localização para recrutadores é zero.
9. **Descriptions divergentes e título único (baixo).** `description`, `og:description` e `twitter:description` são três textos diferentes. Não há problema de SEO, mas convém padronizar. Também há `og:image:alt` ausente.
10. **Link do GitHub com texto só em ícone (baixo).** Os links sociais usam apenas SVG com `title` e `aria-label` no `<svg>` (page.tsx:27-45). O `aria-label` deveria estar no `<a>`. LinkedIn aponta para `linkedin.com/in/rafael-vieiraa` (sem `www`, aceitável).
11. **Currículo em PDF sem `rel`/`download`/tipo (baixo).** `public/curriculo-portugues.pdf` (page.tsx:159) abre em nova aba, o que é bom, mas o PDF não está no sitemap. Sobras de scaffold em `public/` (`next.svg`, `globe.svg`, `file.svg`, `window.svg`) não afetam SEO, apenas poluem.
12. **`next.config.ts` vazio (baixo).** Sem headers de segurança e cache (ex.: `X-Content-Type-Options`, `Referrer-Policy`). Não é SEO direto, mas o score de boas práticas do Lighthouse penaliza. Em dev o header é `Cache-Control: no-cache`, esperado em desenvolvimento.

## As 3 melhorias de maior impacto

### 1. Trocar divs por headings semânticos (page.tsx)

```tsx
// aside
<h1 className="name">Rafael Vieira</h1>
<p className="role">Desenvolvedor Backend NestJS · Salvador, BA · UFBA</p>

// cada seção
<section id="sobre" aria-labelledby="sobre-h">
  <h2 id="sobre-h" className="section-label">Sobre</h2>
  ...
// cargos e projetos
<h3 className="exp-title">...</h3>
<h3 className="proj-name">...</h3>
```

Mantenha as classes atuais (só troque a tag) e zere margens/fonte do heading no CSS (`h1,h2,h3{font:inherit;margin:0}`) para não mudar o visual.

### 2. Metadados completos: metadataBase, canonical, imagem social, title e keywords úteis (layout.tsx)

```tsx
export const metadata: Metadata = {
  metadataBase: new URL("https://rafaelvieira.dev"), // confirme o domínio real
  title: {
    default: "Rafael Vieira | Desenvolvedor Backend NestJS · UFBA, Salvador",
    template: "%s | Rafael Vieira",
  },
  description:
    "Desenvolvedor backend em Salvador (BA), estudante de Sistemas de Informação na UFBA. APIs com NestJS, TypeScript e Prisma. Pesquisador no Aries Lab (PIBIC/CNPq).",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Rafael Vieira | Desenvolvedor Backend NestJS",
    description: "Backend com NestJS e TypeScript. UFBA, Salvador (BA).",
    url: "/",
    siteName: "Rafael Vieira",
    locale: "pt_BR",
    type: "website",
    // a imagem vem de src/app/opengraph-image.tsx (abaixo)
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }],
    apple: "/apple-touch-icon.png", // 180x180
  },
};
```

Imagem social 1200x630 gerada sem arquivo binário, em `src/app/opengraph-image.tsx` (confira o guia em `node_modules/next/dist/docs/01-app/` sobre `ImageResponse`):

```tsx
import { ImageResponse } from "next/og";
export const alt = "Rafael Vieira, Desenvolvedor Backend NestJS";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column",
        justifyContent: "center", padding: 80, background: "#0f1117", color: "#fff" }}>
        <div style={{ fontSize: 84, fontWeight: 700 }}>Rafael Vieira</div>
        <div style={{ fontSize: 40, color: "#9aa4b2", marginTop: 16 }}>
          Desenvolvedor Backend · NestJS · TypeScript
        </div>
        <div style={{ fontSize: 30, color: "#9aa4b2", marginTop: 12 }}>UFBA · Salvador, BA</div>
      </div>
    ),
    size,
  );
}
```

Adicione também `src/app/twitter-image.tsx` reexportando o mesmo, ou deixe o Next reaproveitar a imagem OG. Corrija o `fill` de `public/favicon.svg` para `#ffffff` (ou outra cor com contraste) e gere `favicon.ico` e `apple-touch-icon.png`. Depois do deploy, force a atualização do cache no LinkedIn Post Inspector.

### 3. JSON-LD Person, robots e sitemap

`src/app/page.tsx` (dentro do fragmento, antes de `<Effects />`):

```tsx
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rafael Vieira",
  jobTitle: "Desenvolvedor Backend",
  url: "https://rafaelvieira.dev",
  email: "mailto:contato@rafaelvieira.dev",
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Federal da Bahia", url: "https://www.ufba.br" },
  address: { "@type": "PostalAddress", addressLocality: "Salvador", addressRegion: "BA", addressCountry: "BR" },
  knowsAbout: ["NestJS", "TypeScript", "Node.js", "Prisma", "Docker", "Engenharia de Software"],
  sameAs: ["https://github.com/viRafael", "https://linkedin.com/in/rafael-vieiraa"],
};
// ...
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
/>
```

`src/app/robots.ts`:

```ts
import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: "https://rafaelvieira.dev/sitemap.xml" };
}
```

`src/app/sitemap.ts`:

```ts
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://rafaelvieira.dev", lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
```

Por fim, escreva "Salvador" e "desenvolvedor backend NestJS" ao menos uma vez no texto visível (role ou parágrafo de Sobre) e cadastre o domínio no Google Search Console.

## Checklist rápido pós-correção

- Um único `<h1>`, `<h2>` por seção.
- `curl -s URL | grep -E 'og:image|canonical|ld\+json'` retorna os três.
- `/robots.txt`, `/sitemap.xml`, `/favicon.ico`, `/apple-touch-icon.png` respondem 200.
- Testar no LinkedIn Post Inspector e no preview do WhatsApp.
