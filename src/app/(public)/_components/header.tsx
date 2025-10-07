"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { LogIn, Menu } from "lucide-react"

import {Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger, } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { handleRegister } from "../_actions/login"

export function Header() {
    const {data: session, status } = useSession()
    const [isOpen, setIsOpen] = useState(false)
   
                
    const navItems = [
        {href:"#profissionais", label: "Profissionais"},        
        {href:"/contatos", label: "Contato"},
        {href:"/sobre", label: "Sobre"},
    ]   

    async function handleLogin() {
        await handleRegister("google")
    }
        
    const NavLinks = () => (
        <>
            {navItems.map((item) => (
                <Button 
                    key={item.href}
                    asChild
                    className="bg-transparent hover:bg-transparent text-black shadow-none"
                    onClick={ () => setIsOpen(false)}
                >
                    <Link href={item.href} className="text-base">
                        {item.label}
                    </Link>
                </Button>
            ))}

            {status === "loading" ? (
                <>
                    <p className="text-sm text-gray-500">Autenticando clínica....</p>
                </>
            ) :session ? (
                <Link 
                    href="/dashboard"
                    className="flex items-center justify-center gap-2 bg-zinc-900 hover:scale-105 px-4 py-2 rounded-md text-white"
                >
                    Acessar clínica
                </Link>
            ): (
                <Button className="cursor-pointer" onClick={handleLogin} >
                    <LogIn/>
                    Portal da clínica
                </Button>                
            )}
        </>
    )            

    return (
        <header className="fixed top-0 left-0 right-0 z-[999] py-4 px-6 bg-gray-50">
            <div className="container mx-auto flex items-center justify-between">
                <Link 
                    href="/"
                    className="text-3xl font-bold text-zinc-900"                    
                >
                    Odonto<span className="text-emerald-500">PRO</span>
                </Link>

                <nav className="hidden md:flex items-center space-x-4">
                    <NavLinks/>
                </nav>

                {/**Menu Mobile do Header */}
                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                    <SheetTrigger asChild className="md:hidden">
                        <Button 
                            className="text-black hover:bg-transparent cursor-pointer" 
                            variant="ghost" 
                            size="icon"                             
                        >
                            <Menu className="w-6 h-6"/>
                        </Button>
                    </SheetTrigger>

                    {/**Conteúdo do menu */}
                    <SheetContent side="right" className="w-[240px] sm:w-[300px] z-[9999]">
                        <SheetTitle className="pl-2">Menu</SheetTitle>
                        <SheetHeader></SheetHeader>

                        <SheetDescription className="pl-2">Veja nossos links</SheetDescription>

                        <nav className="flex flex-col space-y-4 mt-6">
                            <NavLinks/>
                        </nav>

                    </SheetContent>
                </Sheet>
            </div>
        </header>
    )
}