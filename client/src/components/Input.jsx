import { MdOutlineExpandMore } from "react-icons/md";

export default function Input({type, name, id, placeholder, variant, value, required, onChange, options = [], label, error}) {
    const inputStyles = {
        auth: "px-3 py-3 text-sm bg-[#f5f5f5] rounded-lg w-[100%] placeholder:text-placeholder",
        employee: "px-3 py-3 text-sm bg-contrast_card text-text rounded-md w-[100%] placeholder:text-placeholder",
        role: "px-3 py-3 text-sm bg-contrast_card text-text rounded-md w-[100%] placeholder:text-placeholder",
        search: "ml-0 pl-8 py-1 text-sm bg-card w-[100px] md:w-[250px]",
        calendar: "px-2 py-4 text-sm h-[25px] bg-card rounded-md border-2 w-[100%] border-[1px] border-border",
        settings: "px-2 py-1 w-[300px] text-sm bg-card rounded-md w-[100%] border-[1px] border-border",
        assistance: "w-full px-3 py-2  bg-card text-sm border-[1px] border-border rounded-lg"
    }

    const selectStyles = {
        primary: `px-3 py-3 w-full cursor-pointer  text-neutral_text appearance-none rounded-lg  text-sm bg-contrast_card ${value == ""?"text-placeholder": "text-text"}`,
        role: `px-3 py-3 w-full cursor-pointer  text-neutral_text appearance-none rounded-lg  text-sm bg-contrast_card ${value == ""?"text-placeholder": "text-text"}`
    }

    return (
        <>
            {label?.show && (
                <label htmlFor={name} className={label.labelStyle}>
                    {label?.text}
                </label>
            )}
            {type == "select" &&(
                <div className="relative">
                    <select name={name} id={id} className={`${selectStyles[variant]}`} onChange={onChange} value={value}>
                        <option value="" disabled >Select {label?.text}</option>
                        {options?.map((opt)=>(
                            <option value={opt.id?opt.id:opt}>{opt.name?opt.name:opt}</option>
                        ))}
                    </select>
                    <MdOutlineExpandMore className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral_text"/>
                </div>
               
            )}
            {["text", "email", "number", "date", "file", "password", "search"].includes(type) && type != "select" && (
                <input onChange={onChange} className={`${inputStyles[variant]} `} type={type} name={name} id={id} required={required} placeholder={placeholder} value={value}/>
            )}

            {error && (
                <p className="text-red-500 text-[0.75rem] mt-1">{error}</p>
            )}
        </>
    )
}