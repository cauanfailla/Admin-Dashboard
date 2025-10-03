export default function Input({type, name, id, placeholder, variant, value}) {
    const styles = {
        primary: "px-3 py-1 rounded-sm border-2 border-neutral-200 w-[260px] my-2",
        secondary: "px-3 p-1 text-[1.1rem] rounded-md bg-sky-700 w-[260px] my-2 text-white font-bold"
    }
    return (
        <input className={`${styles[variant]}`} type={type} name={name} id={id} required placeholder={placeholder} value={value}/>
    )
}