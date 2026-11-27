import { NextResponse, type NextRequest } from "next/server";

/** Redireciona "/" para o idioma preferido do navegador (padrão: português). */
export function proxy(request: NextRequest) {
  const accept = request.headers.get("accept-language") ?? "";
  const first = accept.split(",")[0]?.trim().toLowerCase() ?? "";
  const locale = first.startsWith("en") ? "en" : "pt";
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/"] };
