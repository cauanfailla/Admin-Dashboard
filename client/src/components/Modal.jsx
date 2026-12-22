import { useRef, useEffect } from "react"

export default function  Modal({onClose, toggleButtonRef = {}, variant, style_box, children}) {
    const style = {
        center: "z-10 fixed inset-0 left-0 top-0 flex justify-center items-center bg-modal bg-opacity-96 w-[100%] h-[100%]"
    }
    const addRef = useRef(null)
    useEffect(()=>{
        function handleClickOutside(event) {
            if(addRef.current && !addRef.current.contains(event.target) && !(toggleButtonRef.current && toggleButtonRef.current.contains(event.target))) {
                onClose()
            }
        }
        document.body.style.overflow = "hidden";
        document.addEventListener("mousedown", handleClickOutside)
        return ()=> {
            document.removeEventListener("mousedown", handleClickOutside)
            document.body.style.overflow = "auto";
        }
    }, [onClose])
    
    return (
        <section className={style[variant]}>
            <div ref={addRef} className={style_box}>
                {children}
            </div>
        </section>
    )
}