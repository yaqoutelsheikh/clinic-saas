import type { DefaultSession } from "next-auth";
import type { Role } from "@/app/generated/prisma/client";

declare module "next-auth" {
    interface Session {
        user: { id: string; clinicId: string; role: Role } & DefaultSession["user"];
    }
    interface User {
        clinicId: string;
        role: Role;
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        id: string;
        clinicId: string;
        role: Role;
    }
}