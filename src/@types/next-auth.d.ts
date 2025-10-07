
import { DefaultSession } from "next-auth";

declare module "next-auth" {
    interface Session {
        user: User & DefaultSession['user']
    }
}

interface User {
    id: string;
    address?: string;
    phone?: string;
    name?: string;
    email: string;
    emailVerified?: null | string | boolean
    image?: string;
    status: boolean;
    stripe_customer_id?:string;
    times: string[];
    createdAt?: Date;
    updatedAt?: Date;
}