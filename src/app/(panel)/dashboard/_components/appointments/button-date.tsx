"use client"

import { useRouter } from "next/navigation"
import { ChangeEvent, useState } from "react"
import { format } from "date-fns"

export function DatePickerAppointment() {

    const[selectedDate, setSelectedDate] = useState(format(new Date(), "yyyy-MM-dd"))
    const router = useRouter()

    function handleChangeDate(e: ChangeEvent<HTMLInputElement>){
        
        setSelectedDate(e.target.value)

        /**passar o parâmetro da data para URL , linkar o parametro na URL e depois com o router.push atualizar o agendamento e renderizando conforme o filtro de data informado */
        const url = new URL(window.location.href)

        url.searchParams.set("date", e.target.value)

        router.push(url.toString())
    }

    return(
        <input
            type="date"
            id="start"
            className="border-2 px-2 py-1 rounded-md text-sm md:text-base"
            value={selectedDate}
            onChange={handleChangeDate}
        />

    )
}