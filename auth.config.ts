import type { NextAuthConfig } from "next-auth";
import type { Role } from "@/app/generated/prisma/client";

export const authConfig = {
    pages: { signIn: "/login" },
    session: { strategy: "jwt" },
    providers: [],
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const path = nextUrl.pathname;

            if (path.startsWith("/dashboard")) return isLoggedIn;

            if (isLoggedIn && (path === "/login" || path === "/register")) {
                return Response.redirect(new URL("/dashboard", nextUrl));
            }
            return true;
        },
        jwt({ token, user }) {
            if (user) {
                token.id = user.id as string;
                token.clinicId = user.clinicId;
                token.role = user.role;
            }
            return token;
        },
        session({ session, token }) {
            session.user.id = token.id as string;
            session.user.clinicId = token.clinicId as string;
            session.user.role = token.role as Role;
            return session;
        },
    },
} satisfies NextAuthConfig;