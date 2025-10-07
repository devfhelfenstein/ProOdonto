"use server"
import { PlanDetailInfo } from "./get-plans";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { canCreateService } from "./canCreateService";

type TypeCheck = "service"

export type PLAN_PROP = "BASIC" | "PROFESSIONAL" | "EXPIRED" | "TRIAL"

export interface ResultPermissionProp {
    hasPermission: boolean,
    planId: PLAN_PROP,
    expired: boolean,
    plan: PlanDetailInfo | null,
}

interface CanPermissionProps {
    type: TypeCheck;
}

// Perguntar se você tem permissão pra fazer algo.

export async function canPermission({type}: CanPermissionProps): Promise<ResultPermissionProp> {

    const session = await auth()

    if(!session?.user?.id){
        return {
            hasPermission: false,
            planId: "EXPIRED",
            expired: true,
            plan: null,
        }
    }

    const subscription = await prisma.subscription.findFirst({
        where: { userId: session?.user?.id } })

    switch(type){
        case "service":
            const permission = await canCreateService(subscription,session)

            return permission
                     
        default:
            return {
                hasPermission: false,
                planId: "EXPIRED",
                expired: true,
                plan: null,
            }                        
    }    
}