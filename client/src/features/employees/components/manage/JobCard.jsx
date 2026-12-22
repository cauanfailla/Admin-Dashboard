import { getPositions } from "../../../../services";
import { useState, useEffect } from "react";
import { useUser } from "../../../../context";
import Card from "../../../../components/dashboard/Card"
import Input from "../../../../components/Input"

export default function JobCard({register, formData}) {
    const {accessToken} = useUser()
    const [positions, setPositions] = useState(null)
    
    useEffect(()=>{
        const fetchPositions = async ()=> {
            const data = await getPositions(accessToken)
            setPositions(data)
        }
        fetchPositions()
    }, [])

    const statusOptions = ["Active", "Departed", "Inactive"]

    return (
        <Card className="w-[59%] mt-5 flex-auto p-7">
            <fieldset>
                <legend className="text-lg font-medium">Job Information</legend>
                <div className="w-full mt-3 ">
                    <div className="flex flex-col gap-2 w-full text-sm ">
                        <Input {...register("position_id")} type="select" placeholder="Position" variant="primary" required={true} label={{text: "Position", show: true, labelStyle: "text-label"}} options={positions} />
                    </div>
                </div>
            
                <div className="flex w-full gap-5 mt-4">
                    <div className="flex flex-col w-full text-sm gap-2">
                        <Input {...register("status")} type="select" placeholder="Status" variant="primary" required={true} label={{text: "Status", show: true, labelStyle: "text-label"}} options={statusOptions}/>
                    </div>
                    <div className="flex flex-col w-full text-sm gap-2">
                        <Input {...register("hire_date")} type="date" placeholder="Hire Date" variant="employee" required={true} label={{text: "Hire Date", show: true, labelStyle: "text-label"}}/>
                    </div>
                </div>
                <div>
                    <div className="flex flex-col w-full text-sm gap-2 mt-4">
                        <Input {...register("salary")} type="text" placeholder="Salary" variant="employee" required={true} label={{text: "Salary", show: true, labelStyle: "text-label"}}/>
                    </div>
                </div>
            </fieldset>
            
        </Card>
    )
}