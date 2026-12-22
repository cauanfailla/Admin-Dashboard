import { Outlet } from "react-router-dom";
import Title from "../components/Title";

export default function AuthLayout() {
    return (
        <>
            <header className="fixed w-full z-10 bg-white flex justify-center p-3">
                <Title/>    
            </header>
            <main className="flex justify-center items-center h-[100vh]">
                <Outlet/>
            </main>
        </>
    )
}