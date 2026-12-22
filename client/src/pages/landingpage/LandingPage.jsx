import Title from "../../components/Title";
import NavBar from "../../features/landingpage/components/Navbar"
import Hero from "../../features/landingpage/components/Hero";
import About from "../../features/landingpage/components/About";
import Features from "../../features/landingpage/components/Features";
import Contact from "../../features/landingpage/components/Contact";
export default function LandingPage() {

    return (
        
        <>
            <header className="fixed w-full z-10 bg-white flex justify-between p-5">
                <Title/>
                <NavBar/>
            </header>
            <main className="w-full pt-[75px]">
                <Hero/>
                <About/>
                <Contact/>
                <Features />
            </main>
            <footer className="flex justify-center bg-sky-950 text-white p-6 mt-[200px]">
                <p>©PulseDash</p>
            </footer>
        </>
    )
}