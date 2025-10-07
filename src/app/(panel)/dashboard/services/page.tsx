import getSession from "../../../../lib/getSession"
import { redirect } from "next/navigation"
import { ServicesContent } from "./_components/service-content"
import { Suspense } from "react"
import { Loader } from "lucide-react"

export default async function Services(){
    const session = await getSession()
    
    if(!session){ redirect("/") }

    return(
        <Suspense fallback={
            <div className="text-sm text-gray-500">
                Carregando...
                <button className="animate-spin">
                      <Loader size={26} color="#4b5563"/>  
                </button>
            </div>
        }>
            <ServicesContent userId={session.user?.id!}/>
        </Suspense>
    )
}