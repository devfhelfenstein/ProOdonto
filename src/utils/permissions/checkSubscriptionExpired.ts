"use server"
import { Session } from "next-auth";
import {addDays, isAfter} from "date-fns"
import { ResultPermissionProp } from "./canPermission";
import { TRIAL_DAYS } from "./trial-limits";

export async function checkSubscriptionExpired(session: Session): Promise<ResultPermissionProp> {
    const trailEndDate = addDays(session?.user?.createdAt!,TRIAL_DAYS)

    // verifica com a função isAfter se a data já passou
    if(isAfter(new Date(), trailEndDate)){
        return {
            hasPermission: false,
            planId: "EXPIRED",
            expired: true,
            plan: null,
        }
    }

    // não expirou continua como TRIAL
    return {
            hasPermission: true,
            planId: "TRIAL",
            expired: false,
            plan: null,
        }
   
}