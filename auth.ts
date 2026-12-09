import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { conferirLogin } from "@/lib/api";
import { EsquemaDoLogin } from "@/lib/esquemas";

export const { handlers, auth, signIn, signOut } = NextAuth({
  pages: { signIn: "/entrar" },
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      credentials: { email: {}, senha: {} },
      async authorize(credentials) {
        const parsed = EsquemaDoLogin.safeParse(credentials);
        if (!parsed.success) return null;

        const resultado = await conferirLogin(parsed.data.email, parsed.data.senha);
        if (!resultado.ok) return null;
        return { id: resultado.dado.id };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) token.sub = user.id;
      return token;
    },
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      return session;
    },
  },
});
