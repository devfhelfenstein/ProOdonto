/**
 * Retorna se a data selecionada é a data atual do dia
 * @param date 
 * @returns true / false
 */
export function isToday(date: Date){
    const now = new Date()

    return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate() )
}
/**
 * Verificar se determinado slot já passou. 
 * @param time: string
 * @returns true/false         
 */
export function isSlotInThePast(slotTime: string){
    const [slotHour, slotMinute] = slotTime.split(":").map(Number)

    const now = new Date()
    const currentHour = now.getHours()
    const currentMinute = now.getMinutes()

    if( slotHour < currentHour){
        return true // true quer dizer que a hora já passou
    } else if( slotHour === currentHour && slotMinute <= currentMinute) {
        return true
    }
    return false
}

/**
 * 
 * Verificar se a partir de um slot inicial, existe uma sequência de "requiredSlots" disponíveis
 * Exemplo: se um serviço tem 2 required slots, e começa no time 15:00,
 * precisa garantir que 15:00 e 15:30 não estejam no nosso blockedSlots
 * @returns true/false
 */
export function isSlotSequenceAvailable(
    startSlot: string, // primeiro horário disponível
    requiredSlots: number, // quantidade de slots necessários
    allSlots: string[], // Horários de funcionamento da clínica
    blockedSlots: string[] // Horários bloqueados
){

    const startIndex = allSlots.indexOf(startSlot)  // pegar a posição do primeiro horário que foi selecionado
    if(startIndex === -1 || startIndex + requiredSlots > allSlots.length){
        return false
    }

    for(let i = startIndex; i < startIndex + requiredSlots; i++) {
        const slotTime = allSlots[i]
        if(blockedSlots.includes(slotTime)){
            return false
        }
    }

    return true
}
