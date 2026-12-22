import { useNavigate } from "react-router-dom"
import {useUser} from "../../../context"
import { login } from "../services/login"
import Form from "../../../components/form/Form"
import { loginFields } from "../forms/loginFields"
import { loginBtnsFields } from "../forms/loginFields"
import { loginSchema } from "../../../validation/authSchema"
import Input from "../../../components/Input"
export default function Login() {
    const navigate = useNavigate()
    const {setAuthUser, setAccessToken} = useUser()

    const handleLogin = async (data) =>{
        const result = await login(data)
        console.log(result)
        if (!result) return
        setAccessToken(result.accessToken)
        setAuthUser(result.user)
        navigate("/dashboard")
    }

    return (
        <section className="flex w-[30%] flex-col gap-3 shadow-[0px_0px_2px_rgba(0,0,0,0)] shadow-neutral-400 rounded-lg p-7">
            <h1 className="text-xl font-semibold mb-4 ">Log In</h1>
            <Form onSubmit={handleLogin} schema={loginSchema}>
                {({register, formData}) =>(
                    <>
                        <fieldset>
                            <div className="flex flex-col gap-7">
                                {loginFields.map((f)=>(
                                    <div className="flex flex-col w-full text-sm gap-2 ">
                                        <Input {...register(f.name)} type={f.type} placeholder={f.placeholder} variant={f.variant} required={f.required} label={{...f.label,  labelStyle: "text-label font-medium"}} />
                                    </div>
                                ))}
                            </div>
                        </fieldset>
                        <p className="text-sm text-sky-600 cursor-pointer mt-3">Forgot your password?</p>
                        <div className="">
                            <input className="bg-sky-600 w-full mt-6 cursor-pointer text-white font-semibold px-4 text-sm py-3 rounded-lg" type="submit" value="Sign In" />
                        </div>
                    </>
                )}
            </Form>
        </section>
    )
}