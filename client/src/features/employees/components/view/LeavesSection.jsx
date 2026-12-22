import { useState } from "react";
import { formatDate } from "../../../../utils/formatters"
import { useParams } from "react-router-dom";
import { useLeaves } from "../../hook/LeaveHook";
import LeavesAddModal from "./LeavesAddModal";

export default function LeavesSection() {
    const {id} = useParams()
    const {leaves, setLeaves} = useLeaves(id)
    const [isOpen, setIsOpen] = useState(false)

    const leavesStatusStyle = {
        Open: "bg-status_success text-green-700",
        Close: "bg-[#36415334] text-gray-600"
    }
    
    return (
        <>
            <div className="mb-5 ">
                <div className="flex items-center justify-between">
                    <h1 className="text-base font-medium">Leaves</h1>
                    <button onClick={()=>setIsOpen(true)} className="bg-primary py-1 font-medium text-white px-3 rounded-lg">Add a new Leave</button>
                </div>
                
                <table className="w-full mt-3">
                    <thead className="">
                        <tr className="text-left ">
                            <th className="px-6 py-3 text-sm cursor-pointer select-none whitespace-nowrap">Start</th>
                            <th className="px-6 py-3 text-sm cursor-pointer select-none whitespace-nowrap">Type</th>
                            <th className="px-6 py-3 text-sm cursor-pointer select-none whitespace-nowrap">End</th>
                            <th className="px-6 py-3 text-sm cursor-pointer select-none whitespace-nowrap">Status</th>
                            <th className="px-6 py-3 text-sm cursor-pointer select-none whitespace-nowrap">Aproved</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leaves?.map((l)=>(
                            <tr className="border-t border-border">
                                <td className=" px-6 py-3 text-neutral_text text-sm ">{formatDate(l.start_date)}</td>
                                <td className=" px-6 py-3 text-neutral_text text-sm ">{l.type}</td>
                                <td className=" px-6 py-3 text-neutral_text text-sm ">{formatDate(l.end_date)}</td>
                                <td className=" px-6 py-3 text-neutral_text text-sm">
                                    <span className={`${leavesStatusStyle[l.status]} inline-flex items-center justify-center px-2 py-1 rounded text-xs font-medium`}>
                                        {l.status}
                                    </span>
                                </td>
                                <td className=" px-6 py-3 text-neutral_text text-sm ">{l.role}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {leaves?.length == 0 &&<div className="text-center p-2 text-sm text-neutral_text">No results found</div>}
            </div>

            {isOpen&&
                <LeavesAddModal setIsOpen={setIsOpen} id={id} setLeaves={setLeaves}/>
            }
        </>
    )
}