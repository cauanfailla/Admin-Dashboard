import Form from "../../../../components/form/Form"
import PersonalCard from "./PersonalCard"
import PictureCard from "./PictureCard"
import Button from "../../../../components/Button";
import { useUser } from "../../../../context";
import { companySchema } from "../../../../validation/companySchema"
import { getCompany, updateCompany } from "../../services"
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"
import Card from "../../../../components/dashboard/Card";

export default function CompanyForm() {
    const {accessToken, setAccessToken, logout} = useUser()
    const [company, setCompany] = useState(null)
    const navigate = useNavigate()

    useEffect(()=>{
        const fetchCompany = async ()=>{
            const data = await getCompany({accessToken, setAccessToken, logout})
            setCompany(data)    
        }
        fetchCompany()
    }, [])

    const handleCompanyUpdate = async (data) =>{
        const result = await updateCompany(data, {accessToken, setAccessToken, logout})
        navigate("/company")
    }

    return (
        <Form initialData={company&&company} mode="update" schema={companySchema} onSubmit={handleCompanyUpdate} className="">
            {({register, isSubmitting }) => (
                <>
                    <div className="flex flex-col items-end mb-16 w-full">
                        <div className="flex w-full justify-center gap-5">
                            <PictureCard/>
                            <PersonalCard register={register}/>
                        </div>                    
                    </div>
                    <div className="fixed bottom-0  left-0 w-full  border-t-[1px]  border-border   bg-card backdrop-blur px-6 py-3 flex justify-end gap-3">
                        <Button type="button" variant="secondary" size="md">Cancel</Button>
                        <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Save"}</Button>
                    </div>
                </>
            )}
        </Form>
    )
}