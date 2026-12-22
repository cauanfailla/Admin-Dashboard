import { IoMdClose } from "react-icons/io";
import { IoIosClose } from "react-icons/io";
import { useState, } from "react";
import { MdOutlineEdit } from "react-icons/md";
import { createPosition, deletePosition, updatePosition } from "../services"
import { TbEdit } from "react-icons/tb";
import { positionSchema } from "../../../validation/roleSchema";
import { useUser } from "../../../context";
import { MdDeleteOutline } from "react-icons/md";
import { IoIosAdd } from "react-icons/io";
import { positionFields } from "../forms/positionFields";
import { usePositions } from "../hook/PositionHook";
import { useDepartments } from "../hook/DepartmentHook";
import Card from "../../../components/dashboard/Card";
import Modal from "../../../components/Modal";
import DeleteModal from "../../../components/DeleteModal";
import RoleForm from "./RoleForm";

export default function PositionCard() {
    const {accessToken, setAccessToken, logout} = useUser()
    const {positions, setPositions} = usePositions()
    const {departments, setDepartments} = useDepartments()
    const [isEditOpen, setIsEditOpen] = useState(false)
    const [isModifyOpen, setIsModifyOpen] = useState(false)
    const [isCreateOpen, setIsCreateOpen] = useState(false)
    const [isDeleteOpen, setIsDeleteOpen] = useState(false)
    const [positionToDeleteId, setPositionToDeleteId] = useState(null)
    const [position, setPosition] = useState(null)

    const handlePositionUpdate = async (data) =>{
        const result = await updatePosition(data, position.id, {accessToken, setAccessToken, logout})
        setPositions(prev => prev.map(p => (p.id === position.id ? { ...p, ...result } : p)))
        setIsModifyOpen(false)
    }

    const handlePositionCreate = async (data) => {
        const result = await createPosition(data, {accessToken, setAccessToken, logout})
        setPositions(prev => [...prev, result])
        setIsCreateOpen(false)
    }

    const handlePositionDelete = async (id) => {
        const result = await deletePosition(id, {accessToken, setAccessToken, logout})
        setPositions(prev => prev.filter(p => p.id != id))
        setIsDeleteOpen(false)
    }

    return (
        <Card  className="w-[100%] flex-auto p-5">
            <section className="flex flex-col gap-5 ">
                <div className="flex justify-between items-center">
                    <h1 className=" text-lg font-semibold">Positions</h1>
                    <div className="flex gap-2">
                        <div onClick={()=>setIsEditOpen(!isEditOpen)} className="flex items-center gap-2 border-[1px] border-border py-2 px-2 rounded-2xl cursor-pointer text-sm">
                            {isEditOpen?<IoMdClose className="text-[1rem] text-neutral_text"/>:<MdOutlineEdit className="text-[1rem] text-neutral_text"/>}
                        </div>
                    </div>
                </div>
                <div className=" grid grid-cols-1  lg:grid-cols-1 gap-x-10 gap-5">
                    {positions?.map((p)=>(
                        <div className="flex w-full items-center gap-3">
                            <div className="flex w-full bg-contrast_card h-20 p-4 rounded-lg items-center gap-3 text-sm justify-between">
                                <div>
                                    <p>{p.title}</p>
                                    <p className="text-neutral-500">{p.department}</p>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div>
                                        <p>Employees: {p.total_employees ?? 0}</p>
                                        <p className="text-neutral-500">Active</p>
                                    </div>
                                    
                                    <div className={`${isEditOpen?"flex flex-col gap-2":"hidden"}`}>
                                        {console.log(p)}
                                        <MdDeleteOutline onClick={()=>{setIsDeleteOpen(true); setPositionToDeleteId(p.id)}} size={19} className="cursor-pointer text-icon  hover:text-text transition"/>
                                        <TbEdit onClick={()=>{setPosition({id: p.id, name: p.title, department_id: p.department_id}); setIsModifyOpen(true)}} size={19} className="cursor-pointer  text-icon hover:text-text transition "/>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {isEditOpen&&<div onClick={()=>setIsCreateOpen(true)} className="flex w-full border border-dashed  cursor-pointer border-gray-500 p-4 rounded-lg items-center gap-1 text-sm justify-center">
                    <IoIosAdd size={17}/>
                    <h1 className="font-medium text-neutral_text">Add New Position</h1>
                </div>} 
                {isDeleteOpen&&
                    <DeleteModal handleDelete={handlePositionDelete} id={positionToDeleteId} setIsOpen={setIsDeleteOpen} title={"Delete position"} warning_message="Are you sure you want to remove this position? This action is irreversible" />
                }
                {isCreateOpen&&
                    <Modal onClose={()=>setIsCreateOpen(!isCreateOpen)} style_box="bg-card w-[38%] p-6 round rounded-xl" variant="center">
                       <div className="flex  items-center justify-between mb-3">
                            <h1 className="text-xl font-medium">Add Position</h1>
                            <IoIosClose onClick={()=>setIsCreateOpen(false)} className="text-[2rem] cursor-pointer"/>
                        </div>
                        <RoleForm mode="create" fields={positionFields} onCreate={handlePositionCreate} schema={positionSchema} options={{departments, }}  onCancel={()=> setIsCreateOpen(false)}/>
                    </Modal>
                }
                {isModifyOpen&&
                    <Modal onClose={()=>setIsModifyOpen(!isModifyOpen)} style_box="bg-card w-[38%] p-6 round rounded-xl" variant="center">
                       <div className="flex  items-center justify-between mb-3">
                            <h1 className="text-xl font-medium">Edit Position</h1>
                            <IoIosClose onClick={()=>setIsModifyOpen(false)} className="text-[2rem] cursor-pointer"/>
                        </div>
                        <RoleForm mode="update" fields={positionFields} onUpdate={handlePositionUpdate} schema={positionSchema} options={{departments, }} initialData={position} onCancel={()=>setIsModifyOpen(false)}/>
                    </Modal>
                }
            </section>
        </Card> 
    )
}