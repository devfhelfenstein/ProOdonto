
export function formatPhone(value: string){
    // Remover todos os caractres não numéricos 
    const cleanedValue = value.replace(/\D/g, '')

    // Verifica se o número tem 11 dígitos
    if(cleanedValue.length > 11){
        return value.slice(0,15)
    }

    // Aplicar a mascara
    const formattedValue = cleanedValue
        .replace(/^(\d{2})(\d)/g, '($1) $2')
        .replace(/(\d{4,5})(\d{4})$/, '$1-$2') 

    return formattedValue
}

export function extractPhoneNumber(phone: string) {
    const phoneValue = phone.replace(/[\(\)\s-]/g, "")

    return phoneValue
}


/**
 * 
  
schema para CPF:
  const cpfSchema = z.string().regex(/^\d{3}\.\d{3}\.\d{3}\-\d{2}$/, {
  message: "CPF inválido (ex: 123.456.789-09)",
});

schema para CEP:
const cepSchema = z.string().regex(/^\d{5}-\d{3}$/, {
  message: "CEP inválido (ex: 12345-678)",
});

 
schema para SENHA FORTE:
const passwordSchema = z
  .string()
  .min(8, { message: "A senha deve ter pelo menos 8 caracteres" })
  .regex(/[A-Z]/, { message: "Deve conter uma letra maiúscula" })
  .regex(/[a-z]/, { message: "Deve conter uma letra minúscula" })
  .regex(/[0-9]/, { message: "Deve conter um número" })
  .regex(/[^A-Za-z0-9]/, { message: "Deve conter um caractere especial" });
 */