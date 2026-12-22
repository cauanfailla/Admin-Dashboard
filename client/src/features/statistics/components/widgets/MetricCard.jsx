import { FaUserPlus } from "react-icons/fa";
import { FaUserMinus } from "react-icons/fa";
import { useStatistic } from "../../context/StatisticContext";
import Card from "../../../../components/dashboard/Card";
export default function StatusEmployee({v}) {
    const {status} = useStatistic()
    const present = status?.find(s => s.status == 'Active')?.count || 0
    const leave = status?.find(s => s.status == 'On Leave')?.count || 0
    const departed = status?.find(s => s.status == 'Departed')?.count || 0

    const status_data = [
        {total: present, title: "Present", icon: <FaUserPlus className="text-[1.1rem] text-neutral_text"/>},
        {total: leave, title: "On Leave", icon: <FaUserMinus className="text-[1.1rem] text-neutral_text"/>},
        {total: departed, title: "Departed", icon: <FaUserMinus className="text-[1.1rem] text-neutral_text"/>}
    ]

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 w-[100%] gap-5">
            {status_data.map((s)=>(
                <Card className="px-5 py-2">
                    <div className="flex justify-between items-center gap-5">
                        <div>
                            <h1 className="text-lg text-neutral_text font-bold">{s.total}</h1>
                            <p className="text-xs text-neutral-500">{s.title}</p>
                        </div>
                        <div>
                            {s.icon}
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    )
}