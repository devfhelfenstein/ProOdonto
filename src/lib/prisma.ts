import { PrismaClient } from "@/generated/prisma/client";

let prisma: PrismaClient;

if(process.env.NODE_ENV === "production") {
    prisma = new PrismaClient();

} else {
    let globalWhithPrisma = global as typeof globalThis & {
        prisma: PrismaClient;
    }

    if(!globalWhithPrisma.prisma){
        globalWhithPrisma.prisma = new PrismaClient();
    }
    prisma = globalWhithPrisma.prisma;
}

export default prisma;




