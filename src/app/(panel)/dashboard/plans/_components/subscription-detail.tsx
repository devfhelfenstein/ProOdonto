"use client"

import { Subscription } from "@/generated/prisma";
import { toast } from "sonner";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
} from "@/components/ui/card"
import { subscriptionPlans } from "@/utils/plans";
import { Button } from "@/components/ui/button";
import { createPortalCustomer } from "../_actions/create-portal-customer";

interface SubscriptionDetailProps {
    subscription: Subscription
}

export function SubscriptionDetail( { subscription}: SubscriptionDetailProps){

    async function handleManagerSubscription() {
        const portal = await createPortalCustomer()

        if(portal.error){
            return toast.error("Ocorreu um erro ao criar o portal de assinatura")
        }

        // se sucesso redireciona o usuário para a URL que retornou do meu portal chamado na função createPortalCustomer
        // quando componente client posso utilizar a variável window do java script para redirecionar a URL que retornou
        window.location.href = portal.sessionId;        
    }

    return(
        <Card className="w-full mx-auto">
            <CardHeader>
                <CardTitle className="text-2xl">Seu Plano Atual</CardTitle>
                <CardDescription>
                    Sua assinatura está ativa!
                </CardDescription>
            </CardHeader>

            <CardContent>
                <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg md:text-xl">
                        {subscription.pla === "BASIC" ? "BASIC" : "PROFISSIONAL"}
                    </h3> 

                    <div className="bg-green-500 rounded-md px-4 py-1 text-white w-fit">
                        {subscription.status ==="active" ? "ATIVO" : "INATIVO"}
                    </div>                   
                </div>

                <ul>
                    {subscriptionPlans.find((plan) => plan.id === subscription.pla)?.features.map((feature) => (
                        <li className="space-y-2 list-disc list-inside text-gray-600" key={feature}>
                            {feature}
                        </li>
                    ))}
                </ul>
            </CardContent>
            <CardFooter>
                <Button 
                    onClick={handleManagerSubscription}
                    className="cursor-pointer"
                >
                    Gerenciar Assinaturas
                </Button>
            </CardFooter>
        </Card>
    )
}