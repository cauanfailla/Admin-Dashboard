import ManagementHeader from "../../../components/dashboard/management/ManagementHeader";
import CompanyForm from "../../../features/company/components/edit/CompanyForm";
import { useCompany } from "../../../features/company/hook/CompanyHook";
import Spinner from "../../../components/Spinner";
export default function EditPage() {
    const {loading} = useCompany()
    if (loading) return <Spinner/>
    return (
        <section className="flex flex-col flex-1">
            <ManagementHeader title="Edit Company" backTo="/company" breadcrumbs={[{ label: "Company", href: "/company" }, { label: "Edit Company" }]}/>
            <CompanyForm/>
        </section>
    )
}