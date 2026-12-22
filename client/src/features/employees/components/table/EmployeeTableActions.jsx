import { BiShow } from "react-icons/bi";
import { MdOutlineEdit } from "react-icons/md";
import { Link } from "react-router-dom"

export default function TableActions({id, id_employee, status, remove}) {
    const actions = [
        {to: `manage/${id_employee}/update`, icon: <MdOutlineEdit size={16} className="text-neutral_text cursor-pointer"/>},
        {to: `view/${id_employee}`, icon: <BiShow size={16} className="text-neutral_text cursor-pointer"/>},
    ]

    return (
        <>
            <div className="flex gap-2 justify-end">
                {actions.map((a)=>(
                    <Link to={a.to} >{a.icon}</Link>
                ))}
            </div>
        </>
    )
}