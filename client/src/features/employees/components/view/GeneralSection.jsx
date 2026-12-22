import { useParams } from "react-router-dom"
import { formatDate, formatCurrency } from "../../../../utils/formatters"
import { useEmployee } from "../../context/EmployeeContext";
import { useLeaves } from "../../hook/LeaveHook";

export default function JobsSection() {
    const {id} = useParams()
    const {getEmployeeById} = useEmployee()
    const {leaves} = useLeaves(id)
    const employee = getEmployeeById(id)

    const statusStyle = {
        Active: "bg-status_success text-green-700",
        Departed: "bg-status_danger text-red-700",
        Inactive: "bg-status_warning text-yellow-700"
    }
    const leavesStatusStyle = {
        Open: "bg-status_success text-green-700",
        Close: "bg-[#36415334] text-gray-600"
    }

    const formattedJobs = [
        {data: employee?.["position"], label: "Position"},
        {data: formatCurrency(employee?.["salary"]) , label: "Salary"},
    ]
    
    return (
        <div>
            <div>
                <h1 className="text-base font-medium">Latest Leaves</h1>
                <div className="mb-5 mt-3">
                    <table className="w-full">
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
            </div>
            <div className="mt-5">
                <h1 className="text-base font-medium mb-4">Jobs Info</h1>
                <div className="flex gap-10">
                    {formattedJobs?.map((f,i)=>(
                        <div className="text-sm">
                            <p>{f.data}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="mt-6">
                <h1 className="text-base font-medium mb-4">Status</h1>
                <p className={`${statusStyle[employee?.["status"]]} w-fit py-1 px-2 text-xs rounded-md`}>{employee?.["status"]}</p>
            </div>
        </div>

    )
}