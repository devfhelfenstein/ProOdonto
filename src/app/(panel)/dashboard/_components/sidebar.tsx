"use client"

/**React */
import { useState } from "react"
import { usePathname } from "next/navigation"
import { Banknote, CalendarCheck2, ChevronLeft, ChevronRight, Folder, List, Settings } from "lucide-react"

/**Tailwind CSS */
import clsx from "clsx"

/**Shadcn UI */
import { Sheet,SheetContent,SheetDescription,SheetHeader,SheetTitle,SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger, } from "@/components/ui/collapsible"

/**Next-JS */
import Link from "next/link"
import Image from "next/image"
import logoImg from "../../../../../public/logo-odonto.png"

export function SideBarDashBoard({children}:{children: React.ReactNode}){
    const [isCollapsed, setIsCollapsed] = useState(false)

    const pathName = usePathname()
    
    return(
        <div className="flex min-h-screen w-full">
            
            {/**MENU DESKTOP */}
            <aside className={clsx("flex flex-col border-r bg-gray-50 transition-all duration-300 p-4 h-full ",{
                "w-20": isCollapsed,
                "w-64": !isCollapsed,
                "hidden md:flex md:fixed": true
                })}
                >
                
                <div className="mb-6 mt-4">
                    {!isCollapsed && (
                        <Link href="/">
                            <Image
                                src={logoImg}
                                alt="Logo OdontoPRO"
                                priority
                                quality={100}
                            />
                        </Link>                      
                    )}
                </div>

                <Button 
                    className="bg-gray-100 hover:bg-gray-50 text-zinc-900 self-end mb-2"
                    onClick={() => setIsCollapsed(!isCollapsed)}
                >
                    {!isCollapsed ? <ChevronLeft className="w-12 h-12"/> : <ChevronRight className="w-12 h-12"/>}
                </Button>

                {/**Mostrar apenas quando a sidebar estiver recolhida COLLAPSED */}
                {isCollapsed && (
                    <nav className="flex flex-col gap-1 overflow-hidden mt-2">
                            <SidebarLink
                                href="/dashboard"
                                label="Agendamentos"
                                pathName={pathName}
                                isCollapsed={isCollapsed}
                                icon={<CalendarCheck2 className="w-6 h-6"/>}
                            />  
                            <SidebarLink
                                href="/dashboard/services"
                                label="Serviços"
                                pathName={pathName}
                                isCollapsed={isCollapsed}
                                icon={<Folder className="w-6 h-6"/>}
                            />  
                            <SidebarLink
                                href="/dashboard/profile"
                                label="Meu perfil"
                                pathName={pathName}
                                isCollapsed={isCollapsed}
                                icon={<Settings className="w-6 h-6"/>}
                            />
                            <SidebarLink
                                href="/dashboard/plans"
                                label="Planos"
                                pathName={pathName}
                                isCollapsed={isCollapsed}
                                icon={<Banknote className="w-6 h-6"/>}
                            />                                                             
                    </nav>
                )}


                {/**Mostrar apenas quando a sidebar não estiver recolhida NAO ESTAR collapsed */}    
                <Collapsible open={!isCollapsed}>
                    <CollapsibleContent>
                        <nav className="flex flex-col gap-1 overflow-hidden">
                            
                            <span className="text-sm text-gray-400 font-medium mt-1 uppercase">
                                Painel
                            </span>
                            <SidebarLink
                                href="/dashboard"
                                label="Agendamentos"
                                pathName={pathName}
                                isCollapsed={isCollapsed}
                                icon={<CalendarCheck2 className="w-6 h-6"/>}
                            />  
                            <SidebarLink
                                href="/dashboard/services"
                                label="Serviços"
                                pathName={pathName}
                                isCollapsed={isCollapsed}
                                icon={<Folder className="w-6 h-6"/>}
                            /> 
                            
                            <span className="text-sm text-gray-400 font-medium mt-1 uppercase">
                                Configurações
                            </span>
                            <SidebarLink
                                href="/dashboard/profile"
                                label="Meu perfil"
                                pathName={pathName}
                                isCollapsed={isCollapsed}
                                icon={<Settings className="w-6 h-6"/>}
                            />
                            <SidebarLink
                                href="/dashboard/plans"
                                label="Planos"
                                pathName={pathName}
                                isCollapsed={isCollapsed}
                                icon={<Banknote className="w-6 h-6"/>}
                            />                                                                                 
                        </nav>
                    </CollapsibleContent>
                </Collapsible>
            </aside>

            {/**MENU MOBILE */}
            <div className={clsx("flex flex-1 flex-col transition-all duration-300", {
                "md:ml-20": isCollapsed,
                "md:ml-64": !isCollapsed,
                })}>

                <header className="md:hidden flex items-center justify-between border-b px-2 
                        md:px-6 h-14 z-10 sticky top-0 bg-white"
                >
                    <Sheet>
                        <div className="flex items-center gap-4">
                            <SheetTrigger asChild>
                                <Button variant="outline" size="icon" className="md:hidden" onClick={() => setIsCollapsed(false)}>
                                    <List className="w-5 h-5"/>
                                </Button>
                            </SheetTrigger>

                            <h1 className="text-base md:text-lg font-semibold">
                               Menu OdontoPRO 
                            </h1>
                        </div>
                        {/**Conteúdo do menu Mobile */}
                        <SheetContent side="right" className="max-w[340px] text-black">
                            <SheetTitle>OdontoPRO</SheetTitle>
                            <SheetDescription>Menu Administrativo</SheetDescription>

                            <nav className="grid gap-2 text-base pt-5 ">
                                <SidebarLink
                                    href="/dashboard"
                                    label="Agendamentos"
                                    pathName={pathName}
                                    isCollapsed={isCollapsed}
                                    icon={<CalendarCheck2 className="w-6 h-6"/>}
                                />
                                <SidebarLink
                                    href="/dashboard/services"
                                    label="Serviços"
                                    pathName={pathName}
                                    isCollapsed={isCollapsed}
                                    icon={<Folder className="w-6 h-6"/>}
                                />
                                <SidebarLink
                                    href="/dashboard/profile"
                                    label="Meu perfil"
                                    pathName={pathName}
                                    isCollapsed={isCollapsed}
                                    icon={<Settings className="w-6 h-6"/>}
                                />
                                <SidebarLink
                                    href="/dashboard/plans"
                                    label="Planos"
                                    pathName={pathName}
                                    isCollapsed={isCollapsed}
                                    icon={<Banknote className="w-6 h-6"/>}
                                />
                            </nav>
                        </SheetContent>
                    </Sheet>
                </header>

                <main className="flex-1 py-4 px-2 md:p-6">
                    {children}
                </main>
            </div>            
        </div>
    )
}

interface SideBarProps {
    href: string;
    icon: React.ReactNode;
    pathName: string;
    label: string;
    isCollapsed: boolean;
}

function SidebarLink({href, icon, pathName, label, isCollapsed}:SideBarProps){
    return (
        <Link href={href}>
            <div className={clsx("flex items-center gap-2 px-3 py-2 rounded-md transition-colors ",{
                "text-white bg-blue-500": href === pathName,
                "text-gray-700 hover:bg-gray-100": href !== pathName
            })}>
                <span className="w-6 h-6">{icon}</span>
                {!isCollapsed && <span>{label}</span>}
            </div>            
        </Link>
    )
}