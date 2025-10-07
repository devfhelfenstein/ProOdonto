"use server"
import prisma from "@/lib/prisma"
import { z } from "zod"

const formSchema = z.object({
    name: z.string().min(1,"O nome é obrigatório"),
    email: z.string().email("O e-mail é obrigatório"),
    phone: z.string().min(1,"O telefone é obrigatório"),
    time: z.string().min(1,"O horário é obrigatório"),
    date: z.date(),
    serviceId: z.string().min(1,"O Serviço é obrigatório"),
    clinicId: z.string().min(1,"Clínica é obrigatória")
})

type FormSchema = z.infer<typeof formSchema>

export async function newCreateAppointment(formData: FormSchema){
    const schema = formSchema.safeParse(formData)
    if(!schema.success){
        return {
            error: schema.error.issues[0].message,
        }
    }
   
    try {
    
        const selectedDate = new Date(formData.date)
        const year = selectedDate.getFullYear()
        const month = selectedDate.getMonth()
        const day = selectedDate.getDate()

        const appointmentDate = new Date(Date.UTC(year, month, day, 0, 0, 0, 0 )) // Date.UTC , zera o meu TIME ZONE Local ao salvar o apontamento na minha base de dados....
        
        await prisma.appointment.create({
            data: {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                time: formData.time,
                appointmentDate: appointmentDate,
                serviceId: formData.serviceId,
                userId: formData.clinicId
            }
        })

        return {
            data: "Consulta agendada com sucesso",
        }
        
    } catch (err) {
        console.log(err)
        return {
            error: "Falha ao cadastrar agendamento!"
        }
    }
}