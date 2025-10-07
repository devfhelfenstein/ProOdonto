"use server" 
import { auth } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { z } from "zod"
import { revalidatePath } from "next/cache"

const formSchema = z.object({
    name: z.string().min(1, {message: "O nome é obrigatório."}),
    address: z.string().optional(),
    phone: z.string().optional(),
    status: z.boolean(),
    timeZone: z.string(),
    times: z.array(z.string()),
})

type FormSchema = z.infer<typeof formSchema>

export async function updateProfile(formData: FormSchema) {
    const session = await auth()

    /**validar sessão do usuário logado */
    if(!session?.user?.id){
        return {
            error: "Usuário não encontrado"
        }
    }

    /**validar se o meu schema está recebendo os tipos de dados corretamente, por exemplo o nome precisa ser string */
    const schema = formSchema.safeParse(formData)

    if(!schema.success){
        return {
            error: schema.error.issues[0].message
        }
    }

    try {
        await prisma.user.update({
            where: {
                id: session?.user?.id
            },
            data: {
                name: formData.name,
                address: formData.address,
                phone: formData.phone,
                status: formData.status,
                timeZone: formData.timeZone,
                times: formData.times || [],
            }
        })

        /**Revalida o cache da página profile */
        revalidatePath("/dashboard/profile")

        return {
            data: "Clínica atualizada com sucesso!"
        }                
    } catch (err) {
        console.log(err)
        return {
            error: "Falha ao atualizar clínica"
        }
    }     
}