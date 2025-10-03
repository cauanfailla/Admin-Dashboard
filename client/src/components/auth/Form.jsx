import Input from "../Input"
export default function Form({form, action, title}) {
    const inputs = {
        login: <div className="flex flex-col">
            <Input type="email" name="email" id="iemail" placeholder="Enter your email" variant="primary"/>
            <Input type="password" name="password" id="ipassword" placeholder="Enter your password" variant="primary"/> 
            <Input type="submit" value="Log in" variant="secondary"/>
        </div>,

        register: <div className="flex flex-col">
            <Input type="text" name="text" id="itext" placeholder="Enter your name" variant="primary"/>
            <Input type="email" name="email" id="iemail" placeholder="Enter your email" variant="primary"/>
            <Input type="password" name="password" id="ipassword" placeholder="Enter your password" variant="primary"/> 
            <Input type="submit" value="Sign up" variant="secondary"/>
        </div>
    }
        
    return (
        <section className="shadow-[0_3px_10px_rgba(0,0,0,0.5)] shadow-neutral-400 rounded-lg px-10 py-20" >
            <form className="flex flex-col" action={`${action}`} method="post">
                <h1 className="text-3xl font-bold text-center mb-5">{title}</h1>
                {inputs[form]}
            </form>
        </section>
    )
}