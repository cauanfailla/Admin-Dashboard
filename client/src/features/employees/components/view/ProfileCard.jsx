import { useState } from "react"
import { useParams } from "react-router-dom"
import { useUser } from "../../../../context";
import { deleteEmployee } from "../../services"
import { CiUser } from "react-icons/ci";
import { useNavigate } from "react-router-dom"
import { useEmployee } from "../../context/EmployeeContext";
import DeleteModal from "../../../../components/DeleteModal"
import Card from "../../../../components/dashboard/Card"

export default function ProfileCard() {
    const navigate = useNavigate()
    const { id } = useParams()
    const {getEmployeeById} = useEmployee()
    const [isDeleteOpen, setIsDeleteOpen] = useState(false)
    const {accessToken, setAccessToken, logout} = useUser()
    const employee = getEmployeeById(id)

    const formatted = [
        {data: employee?.["email"], label: "Email"},
        {data: `${employee?.["first_name"]} ${employee?.["last_name"]}`, label: "Name"},
        {data: employee?.["phone"], label: "Phone Number"},
        {data: employee?.["country"], label: "Country"}, 
    ]

    async function handleDelete() {
        const result = await deleteEmployee(id, {accessToken, setAccessToken, logout})
        navigate('/employee')
    }

    return (
        <Card className="w-[43%] flex-auto p-7">
            <div className="flex flex-col justify-center items-center gap-3">
                <div className="flex items-center border-[1px] border-border py-3 px-3 rounded-full w-fit bg-contrast_card">
                    <CiUser size={60}/>
                </div>
                <h1 className="text-xl font-semibold">{employee?.first_name} {employee?.last_name}</h1>
            </div>
            <div className="mt-9">
                <div className="grid grid-cols-1 sm:grid-cols-1 gap-x-10 gap-7 ">
                    {formatted?.map((f,i)=>(
                        <div className="text-sm">
                            <p className="text-label mb-1 font-medium">{f.label}</p>
                            <p>{f.data}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div>
                <button onClick={()=> navigate(`/employee/manage/${id}/update`)} className="bg-primary w-full mt-7 py-2 rounded-lg text-white text-sm font-medium">Edit</button>
                <button onClick={()=>setIsDeleteOpen(true)} className="bg-contrast_card w-full mt-4 py-2 rounded-lg text-text border-[1px] text-sm font-medium">Delete employee</button>
            </div>

            {isDeleteOpen&&
                <DeleteModal handleDelete={handleDelete} id={id} setIsOpen={setIsDeleteOpen} title="Delete employee" warning_message="Are you sure you want to remove this employee? This action is irreversible"/>
            }
        </Card>
    )
}