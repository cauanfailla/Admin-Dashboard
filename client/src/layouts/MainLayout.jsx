import Title from "../components/Title";
import NavBar from "../components/landingpage/Navbar";

export default function MainLayout() {
    return(
        <div>
            <header className="fixed w-full z-10 bg-white flex justify-between p-5">
                <Title/>
                <NavBar/>
            </header>
            <main>
                
            </main>
            <footer>
                
            </footer>
        </div>
    )
}