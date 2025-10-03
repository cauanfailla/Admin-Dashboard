import Title from "../components/Title"
import Form from "../components/auth/Form"
export default function LoginLayout() {
    return (
        <div>
            <header className="fixed w-full z-10 bg-white flex justify-center p-3">
                <Title/>    
            </header>
            <main className="flex justify-center items-center h-[100vh]">
                <Form form="register" action="/auth/register" title="Sign up"/>
            </main>
        </div>
    )
}