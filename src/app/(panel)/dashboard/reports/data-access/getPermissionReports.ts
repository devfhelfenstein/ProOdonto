"use server"
import prisma from "@/lib/prisma"

export async function getPermissionUserToReports({userId} : {userId: string} ) {
    const user = await prisma.user.findFirst({
        where: {
            id: userId
        },
        include: {
            subscription: true
        }
    })

    if(!user){
        return null
    }

    if(!user?.subscription || user.subscription.pla !=="PROFESSIONAL"){
        return null
    }

    return user
    
}