import Title from "../components/Title";
import NavBar from "../components/landingpage/Navbar";
import Hero from "../components/landingpage/Hero";
import About from "../components/landingpage/About";
import Features from "../components/landingpage/Features";
import Contact from "../components/landingpage/Contact";

export default function MainLayout() {
    return(
        <div>
            <header className="fixed w-full z-10 bg-white flex justify-between p-5">
                <Title/>
                <NavBar/>
            </header>
            <main className="w-full pt-[75px]">
                <Hero/>
                <About/>
                <Contact/>
                <Features/>
            </main>
            <footer className="flex justify-center bg-sky-950 text-white p-6 mt-[200px]">
                <p>©PulseDash</p>
            </footer>
        </div>
    )
}