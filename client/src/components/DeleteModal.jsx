import { IoMdClose } from "react-icons/io";
import Modal from "./Modal"

export default function DeleteModal({title, warning_message, handleDelete, setIsOpen, id}) {
    return (
        <Modal onClose={()=>setIsOpen(false)} style_box="w-[33%] bg-card gap-0 rounded-xl p-5 flex flex-col justify-between" variant="center" >
            <div className="flex justify-between items-center">
                <h1 className="text-lg font-medium">{title}</h1>
                <IoMdClose size={18} className="text-neutral_text"/>
            </div>
            <div className="mt-2 text-sm text-neutral_text">
                <p className="text-sm  font-light">{warning_message}</p>
            </div>
            <div className="flex gap-3 justify-end mt-5">
                <button onClick={()=>setIsOpen(false)} className=" bg-contrast_card text-text text-sm text-black py-2 px-4 rounded-lg  hover:bg-bg">Cancel</button>
                <button onClick={()=>handleDelete(id)} className=" bg-primary text-white  hover:bg-sky-700 py-2 px-4 rounded-lg text-sm">Delete</button>
            </div>
        </Modal>
    )
}