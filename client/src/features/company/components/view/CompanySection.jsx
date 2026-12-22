import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { MdOutlineEdit } from "react-icons/md";
import { getCompany, updateCompany } from "../../services"
import { useParams } from "react-router-dom"
import { companyFields } from "../../forms/companyFields";
import { companyBtnsFields } from "../../forms/companyFields";
import { companySchema } from "../../../../validation/companySchema";
import { useUser } from "../../../../context";
import Form from "../../../../components/form/Form"

export default function CompanySection() {
    const {accessToken, setAccessToken, logout} = useUser()
    const navigate = useNavigate()
    const {mode = "view"} = useParams()
    const [company, setCompany] = useState(null)
    console.log(company)
    useEffect(()=>{
        const token = localStorage.getItem("token");
        const fetchCompany = async ()=>{
            const data = await getCompany({accessToken, setAccessToken, logout})
            setCompany(data)    
        }
        fetchCompany()
    }, [])

    if (mode == "edit") {
        const handleCompanyUpdate = async (data) =>{
            const result = await updateCompany(data, {accessToken, setAccessToken, logout})
        }
        return (
            <div className="flex flex-col flex-1 gap-5">
                <Form fields={companyFields} btns={companyBtnsFields} onSubmit={handleCompanyUpdate} initialData={company} mode="update" variant="primary" title="Update" schema={companySchema}/>
            </div>
        )
    }

    return (
        <section className="flex justify-between gap-3">
            <section className=" flex flex-col gap-5 ">
                <h1 className="self-start text-lg font-medium">General</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-5 ">
                    {companyFields?.map((f)=>( 
                        <div className="text-sm">
                            <p className="text-neutral-500">{f.label.text}</p>
                            <p>{company?.[f.name]}</p>
                        </div>
                    ))}
                </div>
                
            </section>
            <div >
                <div onClick={()=>navigate("/company/edit")} className="flex items-center gap-2 border-[1px] border-border py-2 px-3 rounded-2xl cursor-pointer ">
                    <MdOutlineEdit  className="text-[1rem] text-neutral_text"/>
                    <p className="text-neutral_text font-medium">Edit</p>
                </div>
            </div>
        </section>
    )
}