import { getActivity } from "../../services/getActivity"
import { useUser } from "../../../../context";
import { useState, useEffect } from "react";
export default function ActivitySection() {
    const {accessToken, setAccessToken, logout} = useUser()
    const [activity, setActivity] = useState(null)
    useEffect(()=>{
        const fetchActivity = async ()=>{
            const data = await getActivity({accessToken, setAccessToken, logout}, 5)
            setActivity(data)    
        }
        fetchActivity()
    }, [])
    console.log(activity)
    return (
        <div>
            <h1 className="text-base font-medium">Activity</h1>
            <div className="mb-5 mt-5">
                <table className="w-full">
                    <thead>
                        <tr>
                            <th className="px-6 py-3 text-sm cursor-pointer select-none whitespace-nowrap">Time</th>
                            <th className="px-6 py-3 text-sm cursor-pointer select-none whitespace-nowrap">Action</th>
                            <th className="px-6 py-3 text-sm cursor-pointer select-none whitespace-nowrap">Date</th>
                            <th className="px-6 py-3 text-sm cursor-pointer select-none whitespace-nowrap">Id</th>
                        </tr>
                    </thead>
                    <tbody>
                        {activity?.map((a)=>(
                            <tr className="border-t border-border">
                                <td className=" px-6 py-3 text-neutral_text text-sm ">{new Date(a.created_at).toLocaleTimeString([], {hour:  "2-digit", minute: "2-digit"})}</td>
                                <td className=" px-6 py-3 text-neutral_text text-sm ">{a.message}</td>
                                <td className=" px-6 py-3 text-neutral_text text-sm ">{a.created_at.split("T")[0]}</td>
                                <td className=" px-6 py-3 text-neutral_text text-sm ">#{a.entity_id}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
        
    )
}