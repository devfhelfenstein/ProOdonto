"use server"

import { z } from "zod"
import prisma from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { revalidatePath } from "next/cache"

const formSchema = z.object({
    appointmentId: z.string().min(1,"Você precisa fornecer um agendamento"),
})

type FormSchema = z.infer<typeof formSchema>

export async function cancelAppointments(formData: FormSchema){
    const session = await auth()

    if(!session?.user?.id){
        return {
            error: "Usuário não encontrado"
        }
    }

    const schema = formSchema.safeParse(formData)

    if(!schema.success){
        return {
            error: schema.error.issues[0]?.message
        }
    }

    try {
        await prisma.appointment.delete({
            where: {
                id: formData.appointmentId,
                userId: session.user?.id
            }
        })

        revalidatePath("/dashboard")

        return {
            data: "Agendamento cancelado com sucesso!"
        }

        
    } catch (err) {
        //console.log(err)
        return {
            error: "Ocorreu um erro ao deletar este agendamento."
        }        
    }
}