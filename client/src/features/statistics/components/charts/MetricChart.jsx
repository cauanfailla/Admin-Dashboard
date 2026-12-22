import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useStatistic } from "../../context/StatisticContext";
import { CiCalendar } from "react-icons/ci";
import { MdOutlineExpandMore } from "react-icons/md";
import { useState } from "react";
import Card from "../../../../components/dashboard/Card";

export default function StatusChart() {
    const [filters, setFilters] = useState({year: 2025})
    const [isOpen, setIsOpen] = useState(false)
    const {leave, loading} = useStatistic()
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dev"] 
    const data = months.map((m)=>{
        const leav = leave?.find(l=> l.month_name == m)?.leaves || 0
        return {month: m, leaves: leav}
    })
    const dateOptions = ["2025", "2024", "2023"]

    return (
        <Card className="py-3 px-5">
            <div className="flex justify-between items-center pb-2">
                <h1 className="text-md font-medium">Monthly Leave Overview</h1>
                <div className={` relative bg-contrast_card ${isOpen?"rounded-t-md shadow-[0px_0px_1px_rgba(0,0,0,0)] shadow-shadow ":"rounded-md"}  items-center px-2 py-1 gap-1`}>
                    <div onClick={()=>setIsOpen(!isOpen)} className="flex gap-1  cursor-pointer">
                        <CiCalendar className="text-[0.9rem]"/>
                        <p className="text-xs">Date</p>
                        <MdOutlineExpandMore className="text-[0.8rem]"/>
                    </div>
                    {isOpen&&<div className="absolute left-0 mt-1 shadow-[0px_0px_1px_rgba(0,0,0,0)] shadow-shadow bg-contrast_card w-[100%] z-10  rounded-b-md  text-xs flex flex-col items-center">
                        {dateOptions.map((d)=>( 
                            <div onClick={()=>setIsOpen(false)} className="cursor-pointer py-1 hover:bg-card w-full text-center">{d}</div>
                        ))}
                    </div>}
                </div>
            </div>
            
            <ResponsiveContainer  width="100%" height="76%"  style={{ outline: 'none' }}>
                <BarChart data={data} margin={{ top: 5, right: 5, left: -35, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="0 0"  stroke="var(--border)" vertical={false}  />
                    <XAxis  tick={{ fontSize: 11, fill: "#4b5563" }} axisLine={false} tickLine={false} fontSize={"0.6rem"} dataKey="month" />
                    <YAxis domain={[0, 20]}  ticks={[0, 5, 10, 15, 20]} tick={{ fontSize: 10, fill: "#4b5563" }} tickLine={false}  axisLine={false} fontSize={"0.6rem"} />
                    <Bar dataKey="leaves" barSize={10} radius={[15, 15, 0, 0]} fill="#0477BF"   />
                </BarChart>
            </ResponsiveContainer>
        </Card>
    )
}