"use client"
import { useState, useCallback, useEffect } from "react"
import Image from "next/image"
import imgPerfil from "../../../../../../public/foto1.png"
import { MapPin } from "lucide-react"
import { Prisma } from "@/generated/prisma"
import { useAppointmentForm, AppointmentFormData } from "./schedule-form"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { formatPhone } from "@/utils/formatPhone"
import { DateTimePicker } from "./date-picker"

import "react-datepicker/dist/react-datepicker.css";
import { ScheduleTimeList } from "./schedule-time-list"
import { newCreateAppointment } from "../_actions/create-appointment"
import { toast } from "sonner"

type UserWithSubscriptionAndServices = Prisma.UserGetPayload<{
    include: {
        subscription: true,
        services: true,
    }
}>

interface ScheduleContentProps {
    clinic: UserWithSubscriptionAndServices
}

export interface TimeSlot {
    time: string;
    available: boolean;
}

export function ScheduleContent({clinic}: ScheduleContentProps){
    
    const form = useAppointmentForm()
    const { watch } = form
    
    const selectedDate = watch("date")
    const selectedServiceId = watch("serviceId")

    const [selectedTime, setSelectedTime] = useState("") // horário escolhido
    const [availableTimeSlots, setAvailableTimeSlots] = useState<TimeSlot[]>([]) // horários disponiveis
    const [loadingSlots, setLoadingSlots] = useState(false)   
    const [blockedTimes, setBlockedTimes] = useState<string[]>([]) // Quais os horários bloqueados (Endpoint - API para obter os horários já bloqueados na data de agendamento informada para a clínica)
    
    // Função que busca os horários bloqueados (via fetch HTTP)
    // Estamos utilizando o useCallback do React para ganharmos performance e recarregar ele somente quando mudar nosso clinicID , caso contrário ele ficará carregado na memória
    const fetchBlockedTimes = useCallback( async(date: Date): Promise<string[]> => {
        setLoadingSlots(true)
        try {
            
            //const dateString = date.toISOString().split("T")[0]
            
            const dateFormat = date.toLocaleDateString("pt-BR")
            const [day, month, year] = dateFormat.split("/")
            const dateString = year + "-" + month + "-" + day
            
            const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/schedule/get-appointments?userId=${clinic.id}&date=${dateString}`)

            const json = await response.json()            
            setLoadingSlots(false)

            return json // Retornar o array com horários que já tem bloqueado desse dia e dessa clínica
            
        } catch (err) {
            console.log(err)
            setLoadingSlots(false)
            return []
        }               
    }, [clinic.id])
    

   useEffect(() => {    
    if(selectedDate){
        fetchBlockedTimes(selectedDate).then( (blocked) => {
            setBlockedTimes(blocked)  
            
            // montar o array dos horários disponiveis
            const times = clinic.times || []

            const finalSlots = times.map((time) => ({
                time: time,
                available: !blocked.includes(time)  // true or false
            }))
            
            setAvailableTimeSlots(finalSlots)

            // Se o slot atual estiver indisponivel , limpamos a seleção
            const stillAvailable = finalSlots.find( (slot) => 
                slot.time === selectedTime && slot.available
            )
            if(!stillAvailable){
                setSelectedTime("")
            }

        })
    }    
   },[selectedDate, clinic.times, fetchBlockedTimes, selectedTime])


    async function handleRegisterAppointment(formData:AppointmentFormData ) {
        if(!selectedTime){
            return
        }
        
        try {
            const response = await newCreateAppointment({
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                time: selectedTime,
                date: formData.date,
                serviceId: formData.serviceId,
                clinicId: clinic.id,
            })

            if(response.error){
                return toast.error(response.error)
            }
            
            toast.success(response.data)
            form.reset()
            setSelectedTime("")                

        } catch (err) {
            console.log(err)
        }                     
    }
        
    return(
        <div className="min-h-screen flex flex-col">
            <div className="h-32 bg-emerald-500" />

            <section className="container mx-auto px-4 -mt-16">
                <div className="max-w-2xl mx-auto">
                    <article className="flex flex-col items-center">                        
                        <div className="relative h-48 w-48 rounded-full overflow-hidden border-4 border-white mb-8 ">
                            <Image
                                src={clinic.image ? clinic.image : imgPerfil}
                                alt="Foto de perfil da clínica"
                                className="object-cover"
                                priority
                                quality={100}
                                fill
                            />
                        </div>
                        
                        <h1 className="text-2xl font-bold mb-2">{clinic.name}</h1>
                        <div className="flex items-center gap-1 mb-4">
                            <MapPin className="w-5 h-5"/>
                            <span >{clinic.address ? clinic.address : "Endereço não informado"}</span>
                        </div>
                    </article>
                </div>              
            </section>

            <section className="max-w-2xl mx-auto w-full">
                {/**Formulário de agendamento */}
                <Form {...form}>
                    <form 
                        onSubmit={form.handleSubmit(handleRegisterAppointment)}
                        className="mx-2 space-y-6 bg-white p-6 border rounded-md shadow-sm"
                    >
                        
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem className="my-2">
                                    <FormLabel className="font-semibold">Nome completo:</FormLabel>
                                    <FormControl>
                                        <Input
                                            id="name"
                                            placeholder="Digite seu nome completo..."
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage/>
                                </FormItem>
                            )}
                        />
                        
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem className="my-2">
                                    <FormLabel className="font-semibold">Email:</FormLabel>
                                    <FormControl>
                                        <Input
                                            id="email"
                                            placeholder="Digite seu email..."
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage/>
                                </FormItem>
                            )}
                        />
                        
                        <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                                <FormItem className="my-2">
                                    <FormLabel className="font-semibold">Telefone:</FormLabel>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            id="phone"
                                            placeholder="Ex: (XX) XXXXX-XXXX"                                        
                                            onChange={ (e) => {
                                                const formattValue = formatPhone(e.target.value)
                                                field.onChange(formattValue)
                                            }}
                                        />
                                    </FormControl>
                                    <FormMessage/>
                                </FormItem>
                            )}
                        />                                                     

                        <FormField
                            control={form.control}
                            name="date"
                            render={({ field }) => (
                                <FormItem className="flex items-center gap-2 space-y-1">
                                    <FormLabel className="font-semibold">Data do Agendamento:</FormLabel>
                                    <FormControl>
                                        <DateTimePicker
                                            initialDate={new Date()}
                                            className="w-full rounded border p-2 bg-gray-50"
                                            minDate={new Date()}
                                            onChange={(date) => {
                                                if(date){
                                                    field.onChange(date)
                                                    setSelectedTime("")
                                                }                                                
                                            }}
                                        />
                                    </FormControl>
                                    <FormMessage/>
                                </FormItem>
                            )}
                        />   

                        <FormField
                            control={form.control}
                            name="serviceId"
                            render={({ field }) => (
                                <FormItem className="">
                                    <FormLabel className="font-semibold">Selecione o Serviço:</FormLabel>
                                    <FormControl>                                        
                                        <Select onValueChange={(value) => {
                                            field.onChange(value)
                                            setSelectedTime("")
                                        }}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Selecione o seu serviço..."/>
                                            </SelectTrigger>
                                            <SelectContent>
                                                {clinic.services.map((service) => (
                                                    <SelectItem key={service.id} value={service.id}>
                                                        {service.name} - {Math.floor(service.duration / 60)}h {service.duration % 60}min
                                                        
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>                                                                                                                                                                 
                                    </FormControl>
                                    <FormMessage/>
                                </FormItem>
                            )}
                        />   

                        {selectedServiceId && (
                            <div className="space-y-2">
                                <Label className="font-semibold">Horários disponíveis:</Label>
                                <div className="bg-gray-100 p-4 rounded-lg">
                                    {loadingSlots ? (
                                        <p>Carregando horários...</p>
                                    ): availableTimeSlots.length === 0 ? (
                                        <p>Nenhum horário disponível</p>
                                    ): (
                                        <ScheduleTimeList
                                            onSelectedTime={ (time) => setSelectedTime(time) }
                                            clinicTimes={clinic.times}
                                            selectedDate={selectedDate}
                                            selectedTime={selectedTime}
                                            blockedTimes={blockedTimes}
                                            availableTimeSlots={availableTimeSlots}
                                            requiredSlots={
                                                clinic.services.find(service => service.id === selectedServiceId) ? Math.ceil(clinic.services.find(service => 
                                                service.id === selectedServiceId)!.duration / 30) : 1
                                            }                                            
                                        />                                        
                                    )}
                                </div>
                            </div>
                        )}

                        {clinic.status ? (
                            <Button 
                                type="submit"
                                className="bg-emerald-500 cursor-pointer hover:bg-emerald-400 w-full"
                                disabled={!watch("name") || !watch("email") || !watch("phone") || !watch("date")}
                            >
                                Realizar Agendamento
                            </Button>                            
                        ): (
                            <p className="bg-red-500 text-white text-center px-4 py-2 rounded-md">
                                A clínica está fechada nesse momento.
                            </p>
                        )}

                    </form>
                </Form>                 
            </section>
            
        </div>
    )
}