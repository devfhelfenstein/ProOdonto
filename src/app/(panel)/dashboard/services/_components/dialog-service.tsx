"use client"

import { useState } from "react"

/**hook do formulário de services */
import { useDialogServiceForm, DialogServiceFormData } from "./dialog-service-form"

/**shadCN */
import { DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Form, FormControl, FormItem, FormField, FormLabel, FormMessage} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

// utils
import { convertRealToCents } from "@/utils/convertRealToCents"

// api
import { newService } from "../_actions/create-service"
import { updateService } from "../_actions/update-service"

// toast
import { toast } from "sonner"

interface DialogServiceProps {
    closeModal: () => void;
    serviceId?: string;
    initialValues?: {
        name: string;
        price: string;
        hours: string;
        minutes: string;
    }
}

export function DialogService({closeModal, initialValues, serviceId}: DialogServiceProps) {
    
    const form = useDialogServiceForm({initialValues: initialValues})
    
    const [loading, setLoading] = useState(false)

    async function onSubmit(values: DialogServiceFormData) {
        setLoading(true)
        const priceInCents = convertRealToCents(values.price)

        // quando não informado nada no modal de serviços deixar como padrão valor 0
        const hour = parseInt(values.hours) || 0
        const minutes = parseInt(values.minutes) || 0

        // converter para minutos
        const duration = (hour * 60) + minutes

        if(serviceId){
            await editServiceId({
                serviceId: serviceId,
                name: values.name,
                priceInCents: priceInCents,
                duration: duration
            })
                        
            return
        }
                
        const response = await newService({
            name: values.name,
            price: priceInCents,
            duration: duration,
        }) 
        
        setLoading(false)
        
        if(response.error){
            return toast.error(response.error)
        }

        handleCloseModal()
        toast.success("Serviço cadastrado com sucesso!")
    }

    async function editServiceId({serviceId, name, priceInCents, duration}: {serviceId: string, name: string, priceInCents: number, duration: number}) {
        
        const response = await updateService({
            serviceId: serviceId,
            name: name,
            price: priceInCents,
            duration: duration
        })

        setLoading(false)

        if(response.error){
            return toast.error(response.error)
        }
     
        toast.success(response.data)
        handleCloseModal()        
    }

    function handleCloseModal(){
        form.reset()
        closeModal()        
    }

    function changeCurrency(e: React.ChangeEvent<HTMLInputElement>) {
        let { value } = e.target
        value = value.replace(/\D/g,'') /**Substituir os caracteres com regex mantendo somente números */

        /**máscara do preço do serviço */
        if(value){
            value = (parseInt(value, 10) / 100).toFixed(2)
            value = value.replace('.',',')
            value = value.replace(/\B(?=(\d{3})+(?!\d))/g, '.')  // o \B , garante que não teremos o "." ponto no inicio , ele será inserido em conjunto de 3 dígitos 

            // encontra grupo de três dígitos que estejam seguidos por outro grupo de três , garantido que os pontos sejam inseridos entre os milhares.
            // Exemplo: 234.562,90
            // Exemplo: 1.234.567,89
        }

        e.target.value = value
        form.setValue('price',value)        
    }
        
    return(
        <>
            <DialogHeader>
                <DialogTitle>{!initialValues ? "Novo Serviço" : "Editar Serviço"}</DialogTitle>
                <DialogDescription>
                    {!initialValues ? "Adicione um novo serviço" : "Alterar serviço"}
                </DialogDescription>
            </DialogHeader>

            <Form {...form}>
                <form className="space-y-2" onSubmit={form.handleSubmit(onSubmit)}>

                    <div className="flex flex-col">
                        <FormField
                            control={form.control}
                            name="name"
                            render={( { field}) => (
                                <FormItem className="my-2">
                                    <FormLabel className="font-semibold">Nome do serviço</FormLabel>
                                    <FormControl>
                                        <Input {...field} placeholder="Digite o nome do serviço..."/>
                                    </FormControl>
                                    <FormMessage/>                                    
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="price"
                            render={( { field}) => (
                                <FormItem className="my-2">
                                    <FormLabel className="font-semibold">Valor do serviço</FormLabel>
                                    <FormControl>
                                        <Input {...field} 
                                            placeholder="Ex: 120,00"
                                            onChange={changeCurrency}
                                        />
                                    </FormControl>
                                    <FormMessage/>                                    
                                </FormItem>
                            )}
                        />
                    </div>

                    <div>
                        <p className="font-semibold">Tempo de duração do serviço:</p>
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="hours"
                                render={( { field}) => (
                                    <FormItem className="my-2">
                                        <FormLabel className="font-semibold">Horas</FormLabel>
                                        <FormControl>
                                            <Input {...field} placeholder="1" min="0" type="number"/>
                                        </FormControl>
                                        <FormMessage/>                                    
                                    </FormItem>
                                )}
                            />                            
                            <FormField
                                control={form.control}
                                name="minutes"
                                render={( { field}) => (
                                    <FormItem className="my-2">
                                        <FormLabel className="font-semibold">Minutos</FormLabel>
                                        <FormControl>
                                            <Input {...field} placeholder="0" min="0" type="number"/>
                                        </FormControl>
                                        <FormMessage/>                                    
                                    </FormItem>
                                )}
                            />                            
                        </div>                        
                    </div>

                    <Button type="submit" className="w-full font-semibold text-white" disabled={loading}>                        
                        {loading ? "Carregando..." : `${serviceId ? "Atualizar Serviço" : "Cadastrar Serviço"}`}
                    </Button>                  
                </form>
            </Form>
        </>
    )
}
