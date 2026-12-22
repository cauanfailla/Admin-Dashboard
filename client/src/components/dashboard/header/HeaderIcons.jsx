import { CiBellOn } from "react-icons/ci";
import { IoMoonOutline } from "react-icons/io5";
import { CiLight } from "react-icons/ci";
import { ThemeContext } from "../../../context";
import { useContext } from "react";

export default function HeaderIcon() {
    const {theme, changeTheme} = useContext(ThemeContext)
    const style = {
        base: "text-neutral_text cursor-pointer hover:text-text"
    } 
    return (
        <div className="flex items-center gap-5 mx-2">
            <CiBellOn className={`${style.base} text-[1.3rem] `}/>
            {theme == 'dark'?
                <CiLight onClick={()=>changeTheme('light')} className={`${style.base} text-[1.3rem]`}/>:
                <IoMoonOutline onClick={()=>changeTheme('dark')} className={`${style.base} text-[1.1rem]`}/>
            }
        </div>
    )
}