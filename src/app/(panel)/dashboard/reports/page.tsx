import { redirect } from "next/navigation"
import getSession  from "../../../../lib/getSession" 
import { getPermissionUserToReports } from "./data-access/getPermissionReports"

export default async function Reports(){
    const session = await getSession()

    if(!session){ redirect("/") }

    const user = await getPermissionUserToReports({ userId: session?.user?.id! })

    if(!user){
        return(
            <main className="bg-red-500 text-white text-sm md:text-base px-3 py-2 my-2 rounded-md">
                <h1>Você não tem permissão para acessar essa página.</h1>
                <p>Assine o plano PROFISSIONAL para ter acesso completo!</p>
            </main>
        )
    }

    return(
        <main>
            <h1>Página de relatórios...</h1>
        </main>
    )
}