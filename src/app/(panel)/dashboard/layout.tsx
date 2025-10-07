import { SideBarDashBoard } from "./_components/sidebar";

export default function DashBoardLayout({children}: {children: React.ReactNode} ) {
    return (
        <>
            <SideBarDashBoard>
                {children}
            </SideBarDashBoard>            
        </>
    )
}