
import {Card, CardContent, } from "@/components/ui/card"
import Image from "next/image"
import fotoImg from "../../../../public/foto1.png"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Prisma } from "@/generated/prisma"
import { PremiumCardBadge } from "./premium-badge"

type UserWithSubscription  = Prisma.UserGetPayload<{
    include: {
        subscription: true,
    }
}>

interface ProfessionalsProps{
    professionals: UserWithSubscription[]
}

export function Professionals( { professionals }: ProfessionalsProps) {
    return(
        <section className="bg-gray-50 py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                
                <h2 className="text-3xl text-center mb-12 font-bold">
                    Clínicas disponíveis
                </h2>

                <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">                    
                    {professionals.map((professional) => (
                        <Card key={professional.id} className="overflow-hidden hover:shadow-lg duration-300 p-0"> 
                            <CardContent className="p-0">
                                <div>
                                    <div className="relative h-48">
                                        <Image
                                            src={professional.image ? professional.image : fotoImg}
                                            alt="Foto da clínica"
                                            fill
                                            priority
                                            quality={100}
                                            className="object-cover"
                                        />

                                        {professional?.subscription?.status === "active" && professional?.subscription?.pla === "PROFESSIONAL" && <PremiumCardBadge/> }
                                    </div>
                                </div>

                                <div className="p-4 space-y-4 min-h-[160px] flex flex-col justify-between">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="font-semibold">{professional.name}</h3>
                                            <p className="text-sm text-gray-500 line-clamp-2">
                                                {professional.address ?? "Endereço não informado"}
                                            </p>
                                        </div>
                                        {/**Nessa div está sendo estilizada para mostrar uma bolinha na cor verde no CARD 
                                         <div className="bg-emerald-500 rounded-full w-2.5 h-2.5"></div>
                                        */}                                         

                                    </div>
                                    <Link
                                        href={`/clinica/${professional.id}`}
                                        target="_blank"
                                        className="w-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center py-2 rounded-md text-sm md:text-base font-medium "
                                    >
                                        Agendar Horário
                                        <ArrowRight className="ml-2"/>
                                    </Link>
                                </div>

                            </CardContent>
                        </Card>                                           
                    ))}
                </section>

            </div>
        </section>
    )
}