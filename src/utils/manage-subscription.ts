import prisma from "@/lib/prisma";
import { stripe } from "@/utils/stripe"
import { Plan } from "@/generated/prisma";

/**
 * 
 * Salvar , atualizar ou deletar informações de assinaturas (subscriptions) no banco de dados,
 * sincronizando com a API do Stripe
 * 
 * @async
 * @function manageSubscription
 * @param {string} subscriptionId - O ID da assinatura a ser gerenciada
 * @param {string} customerId - O ID do cliente associado a assinatura
 * @param {boolean} createAction - Indica se uma nova assinatura deve ser criada
 * @param {boolean} deleteAction - Indica se uma assinatura deve ser deletada
 * @param {Plan} [type] - O plano associado a assinatura
 * @returns {Promise<Response|void>}
 */
export async function manageSubscription(
    subscriptionId: string,
    customerId: string,
    createAction = false,
    deleteAction = false,
    type?: Plan,
) {

    // buscar do banco de dados o usuário associado a este customerId
    // Salvar os dados da assinatura feita no banco de dados
    const findUser = await prisma.user.findFirst({
        where: {
            stripe_customer_id: customerId,
        }
    })

    if(!findUser){
        return Response.json( { error: "Falha ao realizar assinatura" }, { status: 400})
    }

    const subscription = await stripe.subscriptions.retrieve(subscriptionId)

    const subscriptionData = {
        id: subscription.id,
        userId: findUser.id,
        status: subscription.status,
        priceId: subscription.items.data[0].price.id,
        pla: type ?? "BASIC"
    }
    
    if(subscriptionId && deleteAction){
        await prisma.subscription.delete({
            where: {
                id: subscriptionId,
            }
        })
        return;
    }

    if(createAction){
        try {
            await prisma.subscription.create({
                data: subscriptionData,
            })                         
        } catch (error) {
            console.log("ERRO AO SALVAR ASSINATURA NO BANCO.")
            console.log(error)
        }

    } else {
        try {
            const findSubscription = await prisma.subscription.findFirst({
                where: {
                    id: subscriptionId,
                }
            })

            if(!findSubscription) return

            await prisma.subscription.update({
                where: {
                    id: findSubscription.id,
                },
                data: {
                    status: subscription.status,
                    priceId: subscription.items.data[0].price.id,
                }
            })                        
        } catch (error) {
            console.log("ERRO AO ATUALIZAR ASSINATURA NO BANCO.")
            console.log(error)
        }
    }
}

