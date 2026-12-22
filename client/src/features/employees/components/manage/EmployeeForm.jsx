import { employeeSchema } from "../../../../validation/employeeSchema";
import { createEmployee, updateEmployee } from "../../services"
import { useNavigate, useParams } from "react-router-dom"
import { useUser } from "../../../../context";
import { useEmployee } from "../../context/EmployeeContext";
import Button from "../../../../components/Button";
import JobCard from "./JobCard"
import PersonalCard from "./PersonalCard"
import PictureCard from "./PictureCard"
import Form from "../../../../components/form/Form"

export default function EmployeeForm() {
    const {mode = "create", id} = useParams()
    const {getEmployeeById} = useEmployee()
    const employee = mode == "update" && getEmployeeById(id)
    const { accessToken, setAccessToken, logout } = useUser();
    const navigate = useNavigate()
    const formatted = employee && {...employee, hire_date: employee["hire_date"].split("T")[0]}
    const handleCreate = async (data)=>{
        const result = await createEmployee(data, {accessToken, setAccessToken, logout})
        if(!result) return
        navigate("/employee")
    }
    const handleUpdate = async (data)=>{
        const result = await updateEmployee(data, id, {accessToken, setAccessToken, logout})
        if(!result) return
        navigate("/employee")
    }

    const handleSubmit = async (data)=>{  
        if (mode === "update") return handleUpdate(data)
        return handleCreate(data)
    }

    return (
        <Form initialData={mode != "create" && formatted} mode={mode} schema={employeeSchema} onSubmit={handleSubmit} >
            {({register, formData, isSubmitting}) => (
                <>
                    <div className="flex flex-col items-end w-full mb-16">
                        <div className="flex w-full justify-center gap-5">
                            <PictureCard mode={mode}/>
                            <PersonalCard register={register}/>
                        </div>           
                        <JobCard register={register} formData={formData}/>         
                    </div>
                    <div className="fixed bottom-0 left-0 w-full  border-t-[1px]  border-border   bg-card backdrop-blur px-6 py-3 flex justify-end gap-3">
                        <Button type="button" variant="secondary" size="md">Cancel</Button>
                        <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>{isSubmitting ? "Saving..." : mode === "update" ? "Save" : "Create"}</Button>
                    </div>
                </>
            )}
        </Form>
    )
}