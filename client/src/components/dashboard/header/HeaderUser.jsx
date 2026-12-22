import { useRef, useState } from "react"
import { useUser } from "../../../context"
import { FaUserCircle } from "react-icons/fa";
import { MdExpandMore } from "react-icons/md";
import { MdExpandLess } from "react-icons/md";

import MoreUser from "./UserMore";
import Modal from "../../Modal";
export default function HeaderUser() {
    const toggleButtonRef = useRef(null)
    const [isOpen, setIsOpen] = useState(false)
    const { user, logout } = useUser()
    return (
        <div>
            <div ref={toggleButtonRef} onClick={()=>setIsOpen(!isOpen)} className="flex cursor-pointer items-center">
                <FaUserCircle className="text-[1.9rem] mr-2"/>
                <p className="text-sm hidden sm:block">{user?.name}</p>
                {!isOpen?<MdExpandMore  className="text-[1.1rem] cursor-pointer"/>:<MdExpandLess  className="text-[1.1rem] cursor-pointer"/>} 
            </div>

            {isOpen&&
                <Modal onClose={()=>setIsOpen(!isOpen)} toggleButtonRef={toggleButtonRef} style_box="w-[100%] rounded-lg p-3  text-[0.9rem] h-[195px] bg-card shadow-[0px_0px_3px_rgba(0,0,0,0)] shadow-neutral-400 absolute top-16 left-[0]">
                    <MoreUser name={user?.name} email={user?.email} logout={logout}/>
                </Modal>    
            }
        </div>
    )
}