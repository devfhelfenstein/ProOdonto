import { getAllServices } from "../_data-access/get-all-services"
import { ServicesList } from "./services-list"
import { canPermission } from "@/utils/permissions/canPermission"
import { LabelSubscription } from "@/components/ui/label-subscription"

interface ServicesContentProps {
    userId: string
}

// exemplo de rotina de delay
/*
const delay = (ms: number): Promise<void> => {
    return new Promise((resolve) => {
        setTimeout(resolve, ms)
    })
}
*/

export async function ServicesContent({ userId }: ServicesContentProps) {
    
    //await delay(5000);
    const services = await getAllServices({userId: userId})
    const permissions = await canPermission({ type: "service"})

    //console.log("PERMISSIONS ", permissions)  
            
    return(
        <>
            {permissions.planId === "TRIAL" && (
                <div className="bg-green-500 text-white text-sm md:text-base px-3 py-2 my-4 rounded-md flex flex-col md:flex-row items-center justify-between gap-1">
                    <h3>
                        Você está, no seu plano de testes!
                    </h3>
                </div>
            )}

            {!permissions.hasPermission && (
                <LabelSubscription expired={permissions.expired}/>
            )}
            <ServicesList services={services.data || [] } permission={permissions} />
        </>
    )    
}