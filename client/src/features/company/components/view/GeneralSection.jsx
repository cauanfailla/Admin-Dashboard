import { getActivity } from "../../services/getActivity"
import { useUser } from "../../../../context";
import { useState, useEffect } from "react";
export default function AddressSection() {
    const {accessToken, setAccessToken, logout} = useUser()
    const [activity, setActivity] = useState(null)
    useEffect(()=>{
        const fetchActivity = async ()=>{
            const data = await getActivity({accessToken, setAccessToken, logout}, 3)
            setActivity(data)    
        }
        fetchActivity()
    }, [])
    console.log(activity)

    return (
        <div>
            <div className="">
                <h1 className="text-base font-medium">Latest Activity</h1>
                <div className="mb-5 mt-5">
                    <table className="w-full">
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
            <div>
                <h1 className="text-base font-medium">Addresses</h1>
                <div className="flex gap-5 mt-4">
                    <div className="text-sm border-[1px] w-full  p-4 rounded-xl ">
                        <h2 className="font-medium">Principal</h2>
                        <p className="text-neutral_text mt-2">123 Main St <br/> New York <br /> 10001 United States <br /></p>
                    </div>
                    <div className="text-sm border-[1px] w-full p-4 rounded-xl ">
                        <h2 className="font-medium">Second</h2>
                        <p className="text-neutral_text mt-2">123 Main St <br/> New York <br /> 10001 United States <br /></p>
                    </div>
                </div>
            </div>
        </div>
    )
}