import { IoMdClose } from "react-icons/io";
import { useState, } from "react";
import { MdOutlineEdit } from "react-icons/md";
import { IoIosClose } from "react-icons/io";
import { createDepartment, deleteDepartment, updateDepartment } from "../services"
import { departmentSchema } from "../../../validation/roleSchema";
import {departmentFields} from "../forms/departmentFields"
import { MdDeleteOutline } from "react-icons/md";
import { TbEdit } from "react-icons/tb";
import { useUser } from "../../../context";
import { IoIosAdd } from "react-icons/io";
import { useDepartments } from "../hook/DepartmentHook";
import Card from "../../../components/dashboard/Card";
import Modal from "../../../components/Modal";
import DeleteModal from "../../../components/DeleteModal";
import RoleForm from "./RoleForm";

export default function DepartmentCard() {
    const {accessToken, setAccessToken, logout} = useUser()
    const {departments, setDepartments} = useDepartments()
    const [isEditOpen, setIsEditOpen] = useState(false)
    const [isDeleteOpen, setIsDeleteOpen] = useState(false)
    const [departmentToDeleteId, setDepartmentToDeleteId] = useState(null)
    const [isCreateOpen, setIsCreateOpen] = useState(false)
    const [department, setDepartment] = useState(null)
    const [isModifyOpen, setIsModifyOpen] = useState(false)
    
    const handleDepartmentDelete = async (id) => {
        const result = await deleteDepartment(id, {accessToken, setAccessToken, logout})
        setDepartments(prev => prev.filter(d => d.id != id))
        setIsDeleteOpen(false)
    }

    const handleDepartmentUpdate = async (data) =>{
        const result = await updateDepartment(data, department.id, {accessToken, setAccessToken, logout})
        setDepartments(prev => prev.map(d => (d.id === department.id ? { ...d, ...result } : d)))
        setIsModifyOpen(false)
    }

    const handleDepartmentCreate = async (data) => {
        const result = await createDepartment(data, {accessToken, setAccessToken, logout})
        setDepartments(prev => [...prev, result])
        setIsCreateOpen(false)
    }

    return (
        <Card  className="w-[75%] h-fit flex-auto p-5">
            <section className="flex flex-col gap-5 ">
                <div className="flex justify-between items-center">
                    <h1 className=" text-lg font-semibold">Departments</h1>
                    <div className="flex gap-2">
                        <div onClick={()=>setIsEditOpen(!isEditOpen)} className="flex items-center gap-2 border-[1px] border-border py-2 px-2 rounded-2xl cursor-pointer text-sm">
                            {isEditOpen?<IoMdClose className="text-[1rem] text-neutral_text"/>:<MdOutlineEdit className="text-[1rem] text-neutral_text"/>}
                        </div>
                    </div>
                   
                </div>
                <div className=" grid grid-cols-1 lg:grid-cols-1 gap-x-10 gap-5">
                    {departments?.map((d)=>(
                        <div className="flex w-full items-center gap-3">
                            <div className="flex w-full bg-contrast_card h-[72px] p-4 rounded-lg items-center gap-3 text-sm justify-between">
                                <div>
                                    <p>{d.name}</p>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div>
                                        <p>Positions: {d.total_positions ?? 0}</p>
                                        <p className="text-neutral-500">Active</p>
                                    </div>
                                    <div className={`${isEditOpen?"flex flex-col gap-2":"hidden"}`}>
                                        <MdDeleteOutline onClick={()=>{setIsDeleteOpen(true); setDepartmentToDeleteId(d.id)}} size={18} className="cursor-pointer text-icon hover:text-text transition"/>
                                        <TbEdit onClick={()=>{setDepartment({id: d.id, name: d.name}); setIsModifyOpen(true)}} size={19} className="cursor-pointer  text-icon hover:text-text transition "/>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {isEditOpen&&<div onClick={()=>setIsCreateOpen(true)} className="flex w-full border border-dashed  cursor-pointer border-gray-500 p-4 rounded-lg items-center gap-1 text-sm justify-center">
                    <IoIosAdd size={17}/>
                    <h1 className="font-medium text-neutral_text">Add New Department</h1>
                </div>} 
                {isDeleteOpen&&
                    <DeleteModal handleDelete={handleDepartmentDelete} id={departmentToDeleteId} setIsOpen={setIsDeleteOpen} title="Delete department" warning_message="Are you sure you want to remove this department? This action is irreversible" />
                }
                {isCreateOpen&&
                    <Modal onClose={()=>setIsCreateOpen(!isCreateOpen)} style_box="bg-card w-[38%] p-6 round rounded-xl" variant="center">
                        <div className="flex items-center justify-between mb-3">
                            <h1 className="text-xl font-medium">Add Department</h1>
                            <IoIosClose onClick={()=>setIsCreateOpen(false)} className="text-[2rem] cursor-pointer"/>
                        </div>
                        <RoleForm mode="create" fields={departmentFields} onCreate={handleDepartmentCreate} schema={departmentSchema} onCancel={()=>setIsCreateOpen(false)}/>
                    </Modal>
                }
                {isModifyOpen&&
                    <Modal onClose={()=>setIsModifyOpen(!isModifyOpen)} style_box="bg-card w-[38%] p-6 round rounded-xl" variant="center">
                        <div className="flex  items-center justify-between mb-3">
                            <h1 className="text-xl font-medium">Edit Department</h1>
                            <IoIosClose onClick={()=>setIsModifyOpen(false)} className="text-[2rem] cursor-pointer"/>
                        </div>
                        <RoleForm mode="update" fields={departmentFields} onUpdate={handleDepartmentUpdate} schema={departmentSchema} initialData={department} onCancel={()=>setIsModifyOpen(false)}/>
                    </Modal>
                }
            </section>
        </Card> 
    )
}