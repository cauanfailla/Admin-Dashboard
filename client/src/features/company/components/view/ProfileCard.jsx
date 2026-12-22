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
import Card from "../../../../components/dashboard/Card";
import { PiBuildingOfficeLight } from "react-icons/pi";

export default function ProfileCard() {
    const navigate = useNavigate()
    const {accessToken, setAccessToken, logout} = useUser()
    const [company, setCompany] = useState(null)

    useEffect(()=>{
        const fetchCompany = async ()=>{
            const data = await getCompany({accessToken, setAccessToken, logout})
            setCompany(data)    
        }
        fetchCompany()
    }, [])


    return (
        <Card className="w-[43%] flex-auto p-7">
            <div className="flex flex-col justify-center items-center gap-3">
                <div className="flex items-center border-[1px] border-border py-3 px-3 rounded-full w-fit bg-contrast_card">
                    <PiBuildingOfficeLight size={60}/>
                </div>
                <h1 className="text-xl font-semibold">PulseDash</h1>
            </div>
            <div className="mt-9">
                <div className="grid grid-cols-1 sm:grid-cols-1 gap-x-10 gap-7 ">
                    {companyFields?.map((f)=>(
                         
                        f.label.text != "Address" && <div className="text-sm">
                            <p className="text-label mb-1 font-medium">{f.label.text}</p>
                            <p>{company?.[f.name]}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div>
                <button onClick={()=>navigate('/company/edit')} className="bg-primary w-full mt-7 py-2 rounded-lg text-white text-sm font-medium">Edit</button>
                <button className="bg-contrast_card w-full mt-4 py-2 rounded-lg text-text border-[1px] text-sm font-medium">Delete account</button>
            </div>
        </Card>
    )
}