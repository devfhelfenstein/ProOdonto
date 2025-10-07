"use client"

import { Reminder } from "@/generated/prisma"
import { ScrollArea } from "@/components/ui/scroll-area"

import { 
    Card, 
    CardHeader, 
    CardTitle, 
    CardContent 
} from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import { Plus, Trash } from "lucide-react"
import { deleteReminder } from "../../_actions/delete-reminder"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

import { 
    Dialog, 
    DialogTitle,
    DialogTrigger,
    DialogDescription,
    DialogContent,
    DialogHeader,
} from "@/components/ui/dialog"

import { useState } from "react"

import { ReminderContent } from "./reminder-content"


interface ReminderListProps{
    reminder: Reminder[]
}

export function ReminderList({reminder}: ReminderListProps) { 
    
    const router = useRouter()      

    const [isDialogOpen, setIsDialogOpen] = useState(false)

    async function handleDeleteReminder(id:string) {
        const response = await deleteReminder({ reminderId: id })

        if(response.error){
            return toast.error(response.error)
        }

        toast.success(response.data)
        router.refresh() // atualizar nossa rota , hook que pode ser utilizado somente no component client("componente que possui reatividade")        
    }

    return(
        <div className="flex flex-col gap-3">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-xl md:text-2xl font-bold">Lembretes</CardTitle>

                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger asChild>
                            <Button className="w-9 p-0 cursor-pointer" variant="ghost" >
                                <Plus className="w-5 h-5"/>
                            </Button>                                                                        
                        </DialogTrigger>
              
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Novo Lembrete</DialogTitle>
                                <DialogDescription>Criar um novo lembrete para sua lista.</DialogDescription>
                            </DialogHeader>

                            <ReminderContent
                                closeDialog={ () => {
                                    setIsDialogOpen(false)
                                }}
                             />
                        </DialogContent>
                    </Dialog>                    
                </CardHeader>

                <CardContent>
                    {reminder.length === 0 && (
                        <p className="text-sm text-gray-500">Nenhum lembrete registrado...</p>
                    )}

                    <ScrollArea className="h-[340px] lg:max-h[calc(100vh-15rem)] pr-4 w-full flex-1">
                        {reminder.map((item) => (
                            <article
                                key={item.id}
                                className="flex flex-wrap flex-row items-center gap-2 justify-between py-2 bg-yellow-100 mb-2 px-2 rounded-md"
                            >
                                <p className="text-sm lg:text-base">{item.description}</p>  

                                <Button 
                                    className="bg-red-500 hover:bg-red-400 rounded-full shadow-none p-2 cursor-pointer" 
                                    size="sm" 
                                    onClick={() => handleDeleteReminder(item.id)}
                                >
                                    <Trash className="w-4 h-4 text-white" />
                                </Button>                                                      
                            </article>
                        ))}
                    </ScrollArea>                    
                </CardContent>                
            </Card>            
        </div>
    )
}
