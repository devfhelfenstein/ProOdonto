
export type PlansDetailProps = {
    maxServices: number,
}

export type PlansProps = {
    BASIC: PlansDetailProps,
    PROFESSIONAL: PlansDetailProps,
}


/**
 * Função que retorna os tipos de planos
 * 
 * BASIC
 * PROFESSIONAL
 */
export const PLANS: PlansProps = {
    BASIC: {
        maxServices: 3,
    },
    PROFESSIONAL: {
        maxServices: 50,

    },
}

/**
 * Função de configuração dos planos
 * 
 * BASIC
 * PROFESSIONAL
 */
export const subscriptionPlans = [
    {
        id: "BASIC",
        name: "Basic",
        description: "Perfeito para clínicas menores",
        oldPrice: "R$ 97,90",
        price: "R$ 27,90",
        features: [
            `Até ${PLANS["BASIC"].maxServices} serviços`,
            "Agendamentos ilimitados",
            "Suporte",
            "Relatórios",
        ]
    },
    {
        id: "PROFESSIONAL",
        name: "Profissional",
        description: "Ideal para clínicas maiores",
        oldPrice: "R$ 147,90",
        price: "R$ 97,90",
        features: [
            `Até ${PLANS["PROFESSIONAL"].maxServices} serviços`,
            "Agendamentos ilimitados",
            "Suporte prioritário",
            "Relatórios avançados",
        ]
    },
]