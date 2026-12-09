import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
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

        const pessoa = await prisma.pessoa.findUnique({
          where: { email: parsed.data.email },
        });
        if (!pessoa || !(await bcrypt.compare(parsed.data.senha, pessoa.senhaHash))) {
          return null;
        }

        return { id: pessoa.id };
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
