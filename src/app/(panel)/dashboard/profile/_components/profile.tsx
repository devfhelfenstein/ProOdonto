"use client"
import { useState } from "react"

import { profileFormData, useProfileForm } from "./profile-form"

import { Card, 
        CardContent, 
        CardHeader, 
        CardTitle 
    } from "@/components/ui/card"
    
import { Select, 
        SelectContent, 
        SelectItem, 
        SelectTrigger, 
        SelectValue, 
} from "@/components/ui/select"

import { Form, 
        FormControl, 
        FormField, 
        FormItem, 
        FormLabel, 
        FormMessage, 
} from "@/components/ui/form"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, 
        DialogContent, 
        DialogDescription, 
        DialogHeader, 
        DialogTitle, 
        DialogTrigger, 
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"

import { ArrowRight, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"
import imgTest from "../../../../../../public/foto1.png"
import { Prisma } from "@/generated/prisma" 
import { updateProfile } from "../_actions/update-profile"
import { toast } from "sonner"
import { formatPhone } from "@/utils/formatPhone"
import { generateTimeSlots } from "@/utils/generateTimeSlots"
import { generateTimeZones } from "@/utils/generateTimeZones"
import { signOut, useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { AvatarProfile } from "./profile-avatar"

type UserWithSubscription = Prisma.UserGetPayload<{
    include: {
        subscription: true
    }
}>

interface ProfileContentProps {
    user: UserWithSubscription
}

export function ProfileContent({user}: ProfileContentProps) {   
    
    /**Editar os dados do Perfil que retornaram do banco de dados , recebido como prop do tipo ProfileContentProps */
    const form = useProfileForm({
        name: user.name,
        address: user.address,
        phone: user.phone,
        status: user.status,
        timeZone: user.timeZone,
    }) 
            
    const [selectedHours, setSelectedHours] = useState<string[]>(user.times ?? [])
    const [dialogIsOpen, setDialogIsOpen] = useState(false)
    const { update } = useSession()
    const router = useRouter()
   
    /*consumindo função , que retorna os horários */
    const hours = generateTimeSlots()
    /*consumindo função que retorna os fusos Horários zones */
    const timeZones = generateTimeZones()
    
    /**função para marcar / desmarcar horários selecionados */
    function toogleHour(hour: string) {
        setSelectedHours( (prev) => prev.includes(hour) ? prev.filter( h => h !== hour) : [...prev, hour].sort())
    }

    /**Função para realizar o logout da clínica logada */
    async function handleLogout() {
        await signOut()
        await update()        
        router.replace("/")
    }
 
    async function onSubmit(formData: profileFormData) {
        /*
        const profileData = {
            ...values,
            times: selectedHours
        }
        */
        //const extractedValue = extractPhoneNumber(values.phone || "")       
        const response = await updateProfile({
            name: formData.name,
            address: formData.address,
            phone: formData.phone,
            status: formData.status === "active" ? true : false,
            timeZone: formData.timeZone,
            times: selectedHours || []
        })

       if (response.error){
            return toast.error(response.error)
       }

       toast.success(response.data)
    }

    return(
        <div className="mx-auto">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Meu perfil</CardTitle>
                        </CardHeader>
                        
                        <CardContent className="space-y-6">
                            <div className="flex justify-center">
                                <AvatarProfile avatarUrl={user.image} userId={user.id}/>

                            </div>

                            {/**DIV da parte do formulário */}
                            <div className="space-y-4">                                
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={ ( { field }) => (
                                        <FormItem>
                                            <FormLabel className="font-semibold">Nome completo</FormLabel>
                                            <FormControl>
                                                <Input {...field}
                                                    placeholder="Digite o nome da clínica..."
                                                />
                                            </FormControl>
                                            <FormMessage/>
                                        </FormItem>
                                    ) }
                                />
                                <FormField
                                    control={form.control}
                                    name="address"
                                    render={ ( { field }) => (
                                        <FormItem>
                                            <FormLabel className="font-semibold">Endereço completo</FormLabel>
                                            <FormControl>
                                                <Input {...field}
                                                    placeholder="Digite o endereço da clínica..."
                                                />
                                            </FormControl>
                                            <FormMessage/>
                                        </FormItem>
                                    ) }
                                />
                                <FormField
                                    control={form.control}
                                    name="phone"
                                    render={ ( { field }) => (
                                        <FormItem>
                                            <FormLabel className="font-semibold">Telefone</FormLabel>
                                            <FormControl>
                                                <Input {...field}
                                                    placeholder="(47) 99999-9999"
                                                    onChange={ (e) => {
                                                        const formattedValue = formatPhone(e.target.value)
                                                        field.onChange(formattedValue)
                                                    }}
                                                />
                                            </FormControl>
                                            <FormMessage/>
                                        </FormItem>
                                    ) }
                                />
                                <FormField
                                    control={form.control}
                                    name="status"
                                    render={ ( { field }) => (
                                        <FormItem>
                                            <FormLabel className="font-semibold">Status da clínica</FormLabel>
                                            <FormControl>
                                                <Select onValueChange={field.onChange} defaultValue={field.value} >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Selecione o status da clínica..."/>
                                                    </SelectTrigger>
                                                    <SelectContent >
                                                        <SelectItem value="active">ATIVO (Clínica aberta)</SelectItem>
                                                        <SelectItem value="inactive">INATIVO (Clínica fechada)</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </FormControl>                                            
                                        </FormItem>
                                    ) }
                                />                                

                                {/**Modal dos Horários de Funcionamento da clínica */}
                                <div className="space-y-2">
                                    <Label className="font-semibold">Configurar horários da clínica:</Label>

                                    <Dialog open={dialogIsOpen} onOpenChange={setDialogIsOpen}>
                                        <DialogTrigger asChild>
                                            <Button variant="outline" className="w-full justify-between">
                                                Clique aqui para selecionar horários
                                                <ArrowRight className="w-5 h-5"/>
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <DialogHeader>
                                                <DialogTitle>Horários da clínica</DialogTitle>
                                                <DialogDescription>Selecione abaixo os horários de funcionamento da clínica:</DialogDescription>
                                            </DialogHeader>

                                            <section className="py-4">
                                                <p className="text-sm text-muted-foreground mb-2">
                                                    Clique nos horários abaixo para marcar ou desmarcar:
                                                </p>

                                                <div className="grid grid-cols-5 gap-2">
                                                    {hours.map((hour,index) => (
                                                        <Button 
                                                            key={index} 
                                                            variant="outline" 
                                                            className={cn('h-10', selectedHours.includes(hour) && 'border-emerald-500 text-primary border-2')}
                                                            onClick={ () => toogleHour(hour)}
                                                        >
                                                            {hour}
                                                        </Button>
                                                    ))}
                                                </div>
                                            </section>
                                            <Button 
                                                className="bg-emerald-500 py-2 px-4 rounded-md text-white w-full hover:bg-emerald-400"
                                                onClick={() => setDialogIsOpen(false)}
                                            >
                                                Salvar Horários
                                            </Button>

                                        </DialogContent>
                                    </Dialog>
                                </div> 

                                <FormField
                                    control={form.control}
                                    name="timeZone"
                                    render={ ( { field }) => (
                                        <FormItem>
                                            <FormLabel className="font-semibold">Selecione o fuso horário</FormLabel>
                                            <FormControl>
                                                <Select onValueChange={field.onChange}  defaultValue={field.value}  >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Selecione o seu fuso horário..."/>
                                                    </SelectTrigger>
                                                    <SelectContent >
                                                        {timeZones.map((zone) => (
                                                            <SelectItem key={zone} value={zone}>{zone}</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </FormControl>                                            
                                        </FormItem>
                                    ) }
                                />                                                                       

                                <Button
                                    type="submit"
                                    className="bg-emerald-500 hover:bg-emerald-400 text-white w-full cursor-pointer"
                                >
                                    Salvar Alterações
                                </Button>

                            </div>                           
                        </CardContent>
                    </Card>
                </form>
            </Form>

            <section className="flex items-center gap-2 mt-4">                
                <Button
                    variant="destructive"
                    onClick={handleLogout}
                    className="cursor-pointer"
                >
                    <LogOut className="w-4 h-4"/>
                    Sair da Conta
                </Button>           
            </section>
        </div>       
    )
}
