// Backend meusite.com/api/schedule/get-appointments
// Buscar se tem agendamentos (appointments) emm uma data específica de uma clínica
// Quais horários reservados ?
import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request:NextRequest) {
    const  searchParams  = request.nextUrl.searchParams

    const userId = searchParams.get('userId')
    const dateParam = searchParams.get('date')

    if(!userId || userId === "null" || !dateParam || dateParam === "null") {
        return NextResponse.json({ error: "Nenhum agendamento encontrado!"  },  {  status: 400 })
    }

    try {        
        const [year, month, day] = dateParam.split("-").map(Number) // recebemos como parâmetro a data como string em formato americano AAAA-MM-DD , converter a data recebida em um objeto date.
        
        const startDate = new Date(Date.UTC(year, month - 1, day, 0, 0, 0, 0)) // no java script o mês vai de 0 até 11 , por isso month - 1 , Date.UTC zera o timeZone local
        const endDate =  new Date(Date.UTC(year, month -1, day, 23, 59, 59, 999))

        const user = await prisma.user.findFirst({
            where: { id: userId }
        })

        if(!user){
            return NextResponse.json({
                error: "Nenhum agendamento encontrado!"
            },
            {
                status: 400 // Bad Request
            })                            
        }   

        // buscar os apontamentos do dia , data selecionada no front para a clinica logada , operador gte >= , operador lte <= , pode ser usado com tipos de dados numéricos , datas , string quando aplicado.
        const appointments = await prisma.appointment.findMany({
            where: {
                userId: userId,
                appointmentDate:{
                    gte: startDate,
                    lte: endDate,
                }
            },
            include: {
                service: true,
            }
        })
        
        const blockedSlots = new Set<string>() // Montar todos os slots(quadrados de horário) ocupados , no Set vai receber um conjunto de string´s sem valor repetido, exemplo ["08:00", "08:30", "09:00", "09:30" ...]

        //O for...of é uma forma simples e elegante de iterar sobre valores de arrays (e de outros objetos iteráveis, como strings, Maps, Sets etc.) no JavaScript.
        for(const apt of appointments){
            // Ex: apt.time = "10:00" apt.duration = (60) que equivale 1h
                        
            const requiredSlots = Math.ceil(apt.service.duration / 30) // Verificar quantos Slots estão ocupados partindo do horário selecionado e o tempo de duração , sabendo que em nosso projeto o intervalo é de 30 minutos

            // verificar os horários que a clinica tem, e definir a posição inicial do horário que foi escolhido pela pessoa que agendou determinado serviço
            const startIndex = user.times.indexOf(apt.time) // pegando o index do horário de início, dentro do quadro de horários da clínica , lembrando que no javascript o index inicia-se na posição 0 (zero)
                        
            // percorrer até a quantidade necessário de slots
            if(startIndex !== -1){
                for(let i=0; i < requiredSlots; i++){
                    const blockedSlot = user.times[startIndex + i]
                    if (blockedSlot){
                        blockedSlots.add(blockedSlot)
                    }                    
                }
            }                       
        }
                
        const blockedTimes = Array.from(blockedSlots) // pega os dados inseridos no SET e joga dentro de um array e depois retorna em JSON para utilizar no FRONT-END

        console.log("BLOCKED TIMES: ", blockedTimes)

        return NextResponse.json(blockedTimes)        
        
    } catch (err) {
        console.log(err)
        return NextResponse.json({
            error: "Nenhum agendamento encontrado!"
        },
        {
            status: 400 // Bad Request
        })                
    }           
}