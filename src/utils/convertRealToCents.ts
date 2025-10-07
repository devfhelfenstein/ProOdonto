// - Valor em centavos = valor em reais * 100
// - Valor em reais = valor em centavos / 100


/**
 * Converte um valor monetário em reais(BRL) para centavos.
 * @param {string} amount - O valor monetário em reais(BRL) à ser convertido.
 * @returns {number} - O valor monetário convertido em centavos
 * 
 * @example 
 * convertRealToCents("1.300,56") // Retorna 123456 cents
 */
export function convertRealToCents(amount: string) {
    const numericPrice = parseFloat(amount.replace(/\./g, '').replace(',', '.')) // retira todos os "."  com regex e substitui por "" e depois substitui vírgula por ponto para seguir o formato americano
    const priceInCents = Math.round(numericPrice * 100)

    return priceInCents;  
    
}