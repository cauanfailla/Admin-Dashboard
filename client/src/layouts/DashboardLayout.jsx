import { Outlet } from "react-router-dom";
import Sidebar from "../components/dashboard/sidebar/Sidebar"
import Header from "../components/dashboard/header/Header"

export default function DashboardLayout() {
    return (
        <>
            <aside className="text-text bg-card z-10  shadow-shadow fixed top-0 left-0 py-5 px-4 w-64 h-full shadow-[0px_0px_2px_rgba(0,0,0,0)]  hidden 1md:block">
                <Sidebar/>
            </aside>
            
            <div className="text-text bg-bg 1md:ml-64  flex flex-col flex-1  gap-6 p-6 min-h-screen ">
                <header className="bg-card shadow-shadow  sticky z-10  w-full h-[50px] max-w-[1400px] mx-auto  rounded-lg flex justify-between px-6 shadow-[0px_0px_2px_rgba(0,0,0,0)] ">
                    <Header/>
                </header>
                
                <main className="flex flex-col flex-1 w-full max-w-[1400px] mx-auto">
                    <Outlet/>
                </main>
            </div>
            
        </>       
    )
}