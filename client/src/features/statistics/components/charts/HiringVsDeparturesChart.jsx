import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { CiCalendar } from "react-icons/ci";
import { MdOutlineExpandMore } from "react-icons/md";
import { useStatistic } from "../../context/StatisticContext";
import { useState } from "react";
import Card from "../../../../components/dashboard/Card";
export default function StaffChart() {
    const [filters, setFilters] = useState({year: 2025})
    const [isOpen, setIsOpen] = useState(false)
    const {hire, departure, loading} = useStatistic()
    const month = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dev"] 
    const data = month.map((m) => {
       const hir = hire?.find(h=> h.month_name == m)?.hires || 0
       const dep = departure?.find(d=> d.month_name == m)?.departures || 0
       return {month: m, hires: hir, departures: dep}
    })

    const dateOptions = ["2025", "2024", "2023"]

    return (
        <Card className={"min-h-[200px] max-h-[300px] py-3 px-5"}>
            <div className="flex justify-between items-center ">
                <h1 className="pt-2 font-medium text-base">Hiring vs Departures (Monthly)</h1>
                <div className="flex items-center">
                    <div className="hidden sm:flex text-xs gap-5 mr-4 ">
                        <div className="flex items-center gap-1">
                            <div className="w-[0.4rem] h-[0.4rem] rounded-full bg-palette-main-800"></div>
                            <p>Hires</p>
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="w-[0.4rem] h-[0.4rem] rounded-full bg-palette-secondary-900"></div>
                            <p>Departures</p>
                        </div>
                    </div>
                    <div className={`relative bg-contrast_card ${isOpen?"rounded-t-md shadow-[0px_0px_1px_rgba(0,0,0,0)] shadow-shadow":"rounded-md"}  items-center px-2 py-1 gap-1`}>
                        <div onClick={()=>setIsOpen(!isOpen)} className="flex gap-1  cursor-pointer">
                            <CiCalendar className="text-[0.9rem]"/>
                            <p className="text-xs">Date</p>
                            <MdOutlineExpandMore className="text-[0.8rem]"/>
                        </div>
                        {isOpen&&<div className="absolute left-0 mt-1  bg-contrast_card w-[100%] z-10 shadow-[0px_0px_1px_rgba(0,0,0,0)] shadow-shadow rounded-b-md text-xs flex flex-col items-center">
                            {dateOptions.map((d)=>( 
                                <div onClick={()=>setIsOpen(false)} className="cursor-pointer py-1 hover:bg-card w-full text-center">{d}</div>
                            ))}
                        </div>}
                        
                    </div>
                </div>
            </div>
            {console.log(data)}
            <div className="flex flex-col  items-center">
                {hire&&<ResponsiveContainer width="100%" height={180}>
                    <LineChart data={data} margin={{ top: 30, right: 10, left: -30, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="0 0" stroke="var(--border)"  />
                        <XAxis tick={{ fontSize: 11, fill: "#4b5563" }} axisLine={false} tickLine={false} padding={{ left: 10, right: 10 }} dataKey="month" />
                        <YAxis tick={{ fontSize: 11, fill: "#4b5563" }} tickLine={false}  axisLine={false} />
                        <Line dataKey="departures" dot={{r:0}} strokeWidth={1.5} stroke="#038C8C" type="bump" />
                        <Line dataKey="hires" dot={{r:0}} strokeWidth={1.5} stroke="#0477BF" type="bump" />
                    </LineChart>
                </ResponsiveContainer>}
            </div>
        </Card>
    )
}