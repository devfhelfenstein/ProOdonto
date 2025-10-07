"use client"

import { useReminderForm, ReminderFormData } from "./reminder-form"
import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormMessage,
} from "@/components/ui/form"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

import { createReminder } from "../../_actions/create-reminder"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

interface ReminderContentProps {
    closeDialog: () => void
}

export function ReminderContent({closeDialog}:ReminderContentProps){            
    
    const form = useReminderForm()

    const router = useRouter()

    async function onSubmit(formData:ReminderFormData) {
        
        const response = await createReminder({ description: formData.description })   
        
        if(response.error){
            return toast.error(response.error)
        }

        toast.success(response.data)
        handleCloseModal()
    }

    function handleCloseModal() {
        router.refresh()        
        closeDialog()
        form.reset()        
    }  

    return(
        <div className="grid gap-4 py-4">
         <Form {...form}>
            <form className="flex flex-col gap-4" onSubmit={form.handleSubmit(onSubmit)}>
                <FormField
                    control={form.control}
                    name="description"
                    render={( { field }) => (
                        <FormItem>
                            <FormLabel className="font-semibold">Descreva o lembrete:</FormLabel>
                            <FormControl>
                                <Textarea 
                                    {...field}
                                    placeholder="Descreva o nome do lembrete...."
                                    className="max-h-52"
                                ></Textarea>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <Button
                    type="submit"
                    disabled={!form.watch("description")}
                >
                    Cadastrar Lembrete
                </Button>                
            </form>
        </Form>
        </div>
    )
}