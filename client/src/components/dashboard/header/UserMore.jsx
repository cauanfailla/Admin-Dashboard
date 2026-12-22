import HeaderLink from "./HeaderLinks";

import { FaRegUserCircle } from "react-icons/fa";
import { IoMdHelpCircleOutline } from "react-icons/io";
import { CiLogout } from "react-icons/ci";
export default function MoreUser({email, name, logout}) {
    return (
        <section>
            <div className="border-b text-sm pb-3">
                <p>{name}</p>
                <p className="text-neutral-500">{email}</p>
            </div>
            <div className="mt-2">
                <HeaderLink to="/profile" title="My profile" icon={<FaRegUserCircle className="text-[1.1rem]"/>}/>
                <HeaderLink to="/support" title="Support" icon={<IoMdHelpCircleOutline className="text-[1.3rem]"/>}/>

                <div onClick={()=>{ logout(); localStorage.removeItem("token"); window.location.href = "/login"}} className="flex gap-2 items-center rounded-lg cursor-pointer py-2 px-3 hover:bg-card">
                    <CiLogout className="text-[1.3rem]"/>
                    <p>Log out</p>
                </div>
            </div>
        </section>
    )
}