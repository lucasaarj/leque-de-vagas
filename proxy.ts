import { NextResponse } from "next/server";
import { auth } from "@/auth";

export default auth((request) => {
  if (!request.auth) {
    return NextResponse.redirect(new URL("/entrar", request.nextUrl));
  }
});

export const config = {
  matcher: ["/vagas/nova", "/vagas/:id/editar", "/painel", "/empresas/:slug/editar"],
};
