import { Footer } from "./_components/footer";
import { Header } from "./_components/header";
import { Hero } from "./_components/hero";
import { Professionals } from "./_components/professionals";
import { getProfessionals } from "./_data-access/get-professionals";

export const revalidate = 120; // 120 segundos = 2 minutos , revalidando o cache da página HOME 

export default async function Home() {

  // exemplo de revalidate com fetch acessando API de terceiros
  // const data = await fetch("https://api.vercel.app/blog", { next: { revalidate: 60 } })
  
  const professionals = await getProfessionals()

  return(
    <div className="flex flex-col min-h-screen">   
      <Header/>        
      <div>
        <Hero/>
        <Professionals professionals={professionals || []}/>
        <Footer/>
      </div> 
    </div>
  )
}