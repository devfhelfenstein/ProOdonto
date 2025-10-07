/**
 * Função para montar o quadro de horários de forma automática
 * Iniciando às 08:00 finalizando às 24:00 com intervalos de 30 minutos
 * @returns string[] 
 */
export function generateTimeSlots():string[] {
    const hours: string[] =  []

    for( let i = 8; i <=24; i++ ){
        for( let j = 0; j < 2; j++){
            const hour = i.toString().padStart(2,"0");
            const minute = (j * 30).toString().padStart(2,"0")
            hours.push(`${hour}:${minute}`)
        }
    }
    return hours
}

