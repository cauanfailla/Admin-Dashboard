import { useUser } from "../../../../context";
import { leaveSchema } from "../../../../validation/leaveSchema";
import { createLeave } from "../../services"
import { IoIosClose } from "react-icons/io";
import Modal from "../../../../components/Modal";
import Form from "../../../../components/form/Form";
import Input from "../../../../components/Input";
import Button from "../../../../components/Button";

export default function LeavesAddModal({setIsOpen, id, setLeaves}) {
    const { accessToken, setAccessToken, logout } = useUser();

    const handleLeaveAdd = async (data)=>{
        data["employee_id"] = id
        const result = await createLeave(data, {accessToken, setAccessToken, logout})
        console.log(result)
        setLeaves(prev => [...prev, result])
        setIsOpen(false)
    }

    const typeOptions = ["Sick", "Personal", "Vecation"]
    const statusOptions = ["Open", "Close"]

    return (
        <Modal onClose={()=>setIsOpen(false)} style_box="bg-card w-[38%] p-6 round rounded-xl" variant="center">
            <div className="flex  items-center justify-between mb-3">
                <h1 className="text-xl font-medium">Create Leave</h1>
                <IoIosClose onClick={()=>setIsOpen(false)} className="text-[2rem] cursor-pointer"/>
            </div>
            <Form onSubmit={handleLeaveAdd} schema={leaveSchema}>
                {({register, formData}) => (
                    <>
                        <fieldset className="flex flex-col gap-4">
                            <div className="flex flex-col w-full text-sm gap-2">
                                <Input {...register("type")} type="select" placeholder="Type" variant="primary" required={true} label={{text: "Type", show: true, labelStyle: "text-label"}} options={typeOptions}/>
                            </div>
                            <div className="flex flex-col w-full text-sm gap-2">
                                <Input {...register("status")} type="select" placeholder="Status" variant="primary" required={true} label={{text: "Status", show: true, labelStyle: "text-label"}} options={statusOptions}/>
                            </div>
                            <div className="flex flex-col w-full text-sm gap-2">
                                <Input {...register("start_date")} type="date" placeholder="Start Date" variant="employee" required={true} label={{text: "Start Date", show: true, labelStyle: "text-label"}}/>
                            </div>
                            <div className="flex flex-col w-full text-sm gap-2">
                                <Input {...register("end_date")} type="date" placeholder="End Date" variant="employee" required={true} label={{text: "End Date", show: true, labelStyle: "text-label"}}/>
                            </div>
                        </fieldset>
                        <div className="flex justify-end mt-5 gap-3">
                            <Button type="button" variant="secondary" size="md">Cancel</Button>
                            <Button type="submit" variant="primary" size="md">Create</Button>
                        </div>
                    </>
                )}
            </Form>
        </Modal>
    )
}