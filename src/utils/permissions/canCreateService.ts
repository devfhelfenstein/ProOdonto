"use server"
import { Subscription } from "@/generated/prisma";
import prisma from "@/lib/prisma";
import { Session } from "next-auth";
import { getPlans } from "./get-plans";
import { PLANS } from "../plans";
import { checkSubscriptionExpired } from "./checkSubscriptionExpired";
import { ResultPermissionProp } from "./canPermission";

export async function canCreateService(subscription: Subscription | null, session: Session): Promise<ResultPermissionProp> {
    try {
        const serviceCount = await prisma.service.count({
            where: { 
                userId: session?.user?.id,
                status: true, 
            } 
        })

        if(subscription && subscription.status === "active") {
            const plan = subscription.pla
            const planLimits = await getPlans(plan)

            console.log("LIMITES DO SEU PLANO: ", planLimits)

            return {
                hasPermission: planLimits.maxServices === null || serviceCount < planLimits.maxServices,
                planId: subscription.pla,
                expired: false,
                plan: PLANS[subscription.pla],
            }            
        }

        // PERÍODO TRIAL - Plano de Testes
        const checkTestLimit = await checkSubscriptionExpired(session)

        return checkTestLimit
        
    } catch (err) {
        return {
            hasPermission: false,
            planId: "EXPIRED",
            expired: false,
            plan: null,
        }                
    }    
}