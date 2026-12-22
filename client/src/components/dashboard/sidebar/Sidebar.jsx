import Title from "../../Title"
import { IoHomeOutline } from "react-icons/io5";
import { CiUser } from "react-icons/ci";
import { CiCalendar } from "react-icons/ci";
import { CiHeadphones } from "react-icons/ci";
import { CiGrid31 } from "react-icons/ci";
import { PiBuildingOfficeLight } from "react-icons/pi";
import { IoSettingsOutline } from "react-icons/io5";
import { NavLink } from "react-router-dom";

export default function Sidebar({current}) {
    const style = {
        primary: "flex py-2 px-4 mt-1 rounded-r-md items-center gap-3 cursor-pointer ",
        neutral: "bg-card hover:bg-contrast_card",
        active: "bg-light_primary font-medium  text-palette-main-800 border-l-[3px] border-palette-main-800"
    }

    const btns = {
        general: [
            {to: "/dashboard", icon: IoHomeOutline, title: "Overview"},
            {to: "/employee", icon: CiUser, title: "Employees"},
            {to: "/calendar", icon: CiCalendar, title: "Calendar"}
        ],
        administration: [
            {to: "/role", icon: CiGrid31, title: "Team Roles"},
            {to: "/company", icon: PiBuildingOfficeLight, title: "Company"},
        ],
        support: [
            {to: "/help", icon: CiHeadphones, title: "Assistance"},
            {to: "/settings", icon: IoSettingsOutline, title: "Settings"},
        ],
    }

    return (
        <>
            <Title/>
            <section className="flex flex-col mt-10">
                <p className="text-neutral-500 text-sm mb-2">General</p>
                {btns.general.map((b)=>( 
                    <NavLink to={b.to} className={({ isActive })=> `${style['primary']} ${isActive ? style['active'] : style['neutral']}` }>
                        <div className="flex items-center gap-3">
                            <div className="text-[1.3rem] "><b.icon/></div>
                            <div className="text-sm">{b.title}</div>
                        </div>
                    </NavLink>
                ))}

                <p className="text-neutral-500 text-sm mt-2 mb-2">Administration</p>
                {btns.administration.map((b)=>( 
                    <NavLink to={b.to} className={({ isActive })=> `${style['primary']} ${isActive ? style['active'] : style['neutral']}` }>
                        <div className="flex items-center gap-3">
                            <div className="text-[1.3rem] "><b.icon/></div>
                            <div className="text-sm">{b.title}</div>
                        </div>
                    </NavLink>
                ))}

                <p className="text-neutral-500 text-sm mt-2 mb-2">Support</p>
                {btns.support.map((b)=>( 
                    <NavLink to={b.to} className={({ isActive })=> `${style['primary']} ${isActive ? style['active'] : style['neutral']}` }>
                        <div className="flex items-center gap-3">
                            <div className="text-[1.3rem] "><b.icon/></div>
                            <div className="text-sm">{b.title}</div>
                        </div>
                    </NavLink>
                ))}
            </section>
        </>
    )
}