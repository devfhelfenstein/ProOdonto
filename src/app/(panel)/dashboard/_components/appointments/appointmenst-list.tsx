"use client"
import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Card,
         CardHeader,
         CardTitle,
         CardContent,
 } from "@/components/ui/card"

 import { 
    Dialog,
    DialogTrigger,
 } from "@/components/ui/dialog"

import { useQuery,useQueryClient } from "@tanstack/react-query"
import { format } from "date-fns"
import { Prisma } from "@/generated/prisma"
import { Button } from "@/components/ui/button"
import {X, Eye} from "lucide-react"
import { cancelAppointments } from "../../_actions/cancel-appointments"
import { toast } from "sonner"
import { DialogAppointment } from "./dialog-appointment"
import { DatePickerAppointment } from "./button-date"

export type AppointmentWithService = Prisma.AppointmentGetPayload<{
    include: {
        service: true,
    }
}>

interface AppointmentsListProps {
    times: string[]
}

export function AppointmentsList({ times }: AppointmentsListProps) {

    const searchParams = useSearchParams()
    const date = searchParams.get("date")   
    const queryClient = useQueryClient()
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [editAppointment, setEditAppointment] = useState<AppointmentWithService | null>(null)
    
    const { data, isLoading, refetch } = useQuery({
        queryKey:["get-appointments", date],
        queryFn: async() => {
            // aqui vamos buscar da nossa rota

            let activeDate = date

            if(!activeDate){
                const today = format(new Date(), "yyyy-MM-dd")
                activeDate = today
            }

            const url = `${process.env.NEXT_PUBLIC_URL}/api/clinic/appointments?date=${activeDate}`

            const response = await fetch(url)          

            const json = await response.json() as AppointmentWithService[]
           
            if(!response.ok){
                return []
            }

            return json

        },
        staleTime: 20000, // após 20 segundos o cache é revalidado pegando dados frescos novamente da nossa API 
        refetchInterval: 60000,  // vai fazer um refetch de forma automática sem a necessidade de dar um F5 na tela em 60 segundos nesse nosso exemplo    

    })

    // Monta occupantMap slot > appointment
    // Se um Appointment começa no time (15:00) e tem requiredSlots 2
    // occupantMap["15:00", appointment] occupantMap["15:30", appointment]
    const occupantMap: Record<string, AppointmentWithService> = {}   
    if(data && data.length > 0){
        // Preencher os slots ocupados...
        for(const appointment of data){

            // Calcular quantos slots necessários ocupa
            const requiredSlots = Math.ceil(appointment.service.duration / 30)

            // Descobrir qual é o índice do nosso array de horários esse agendamento começa.
            const startIndex = times.indexOf(appointment.time)

            // Se encontrou o index percorrer os slots até a quantidade necessária
            if(startIndex !== -1){
                for(let i = 0; i < requiredSlots; i++){
                    const slotIndex = startIndex + i

                    if (slotIndex < times.length) {
                        occupantMap[times[slotIndex]] = appointment
                    }
                }
            }
        }
    }

    async function handleCancelAppointment(appointmentId:string) {
        const response = await cancelAppointments( { appointmentId: appointmentId})

        if(response.error){
            return toast.error(response.error)
        }
        
        /**antes de realizar  o refetch precisa invalidar o nosso cache , pois conforme configurarmos acima no useQuery, a propriedade staleTime está em 20 segundos */
        queryClient.invalidateQueries( { queryKey: ["get-appointments"]})
        await refetch()
        toast.success(response.data)
        
    }

    return(
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-xl md:text-2xl font-bold">Agendamentos</CardTitle>

                    <DatePickerAppointment/>
                </CardHeader>

                <CardContent>
                    <ScrollArea className="h-[calc(100vh-20rem) lg:h-[calc(100vh-15rem)] pr-4">
                        {isLoading ? (
                            <p className="text-sm text-gray-500">Carregando agenda...</p>

                        ): (
                            times.map((slot) => {

                                const ocuppant = occupantMap[slot]  
                                
                                if(ocuppant){
                                    return (
                                        <div key={slot} className="flex items-center py-2 border-t last:border-b">
                                            <div className="w-16 text-sm font-semibold ">{slot}</div>
                                            <div className="flex-1 text-sm">
                                                <div className="font-semibold">{ocuppant.name}</div>
                                                <div className="text-sm text-gray-500">{ocuppant.phone}</div>
                                            </div>

                                            <div className="ml-auto">
                                                <div className="flex">
                                                    <DialogTrigger asChild>
                                                        <Button 
                                                            className="cursor-pointer"
                                                            variant="ghost" 
                                                            size="icon"  
                                                            onClick={ () => setEditAppointment(ocuppant)}                                                  
                                                        >
                                                            <Eye className="w-4 h-4"/>
                                                        </Button>                                                        
                                                    </DialogTrigger>

                                                    <Button 
                                                        className="cursor-pointer"
                                                        variant="ghost" 
                                                        size="icon"
                                                        onClick={ () => handleCancelAppointment(ocuppant.id)}
                                                    >
                                                        <X className="w-4 h-4"/>
                                                    </Button>                                                
                                                </div>
                                            </div>
                                        </div> 
                                    )                                
                                }

                                return (
                                    <div key={slot} className="flex items-center py-2 border-t last:border-b">
                                        <div className="w-16 text-sm font-semibold ">{slot}</div>
                                        <div className="flex-1 text-sm">
                                            Disponível
                                        </div>
                                    </div> 
                                )
                            })                                    
                        )}
                    </ScrollArea>                
                </CardContent>           
            </Card> 

            <DialogAppointment appointment={editAppointment}/>

        </Dialog>        
    )
}