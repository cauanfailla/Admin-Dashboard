import { useNavigate } from "react-router-dom"
import { register } from "../services/register"
import Form from "../../../components/form/Form"
import { registerFields } from "../forms/registerFields"
import { registerBtnsFields } from "../forms/registerFields"

export default function Register() {
    const navigate = useNavigate()

    const handleSignup = async (data) =>{
        const result = await register(data)
        if (!result) return 
        if (result.token) {
            localStorage.setItem("token", result.token)
        }
        navigate('/dashboard')
    }
    
    return (
        <section className="shadow-[0_3px_10px_rgba(0,0,0,0.5)] shadow-neutral-400 rounded-lg px-10 py-20">
            <Form fields={registerFields} btns={registerBtnsFields} variant="primary" action="/auth/register" onSubmit={handleSignup}/>
        </section>
    )
}