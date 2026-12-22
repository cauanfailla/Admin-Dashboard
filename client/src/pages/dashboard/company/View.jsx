import ManagementHeader from "../../../components/dashboard/management/ManagementHeader"
import ManagementTabs from "../../../components/dashboard/management/ManagementTabs"
import { companyTabs } from "../../../features/company/config/companyTabs"
import ProfileCard from "../../../features/company/components/view/ProfileCard"
import GeneralCard from "../../../features/company/components/view/ViewCard"
import { useCompany } from "../../../features/company/hook/CompanyHook"
import { useActivity } from "../../../features/company/hook/ActivityHook"
import Spinner from "../../../components/Spinner"
export default function ViewPage() {
    const company = useCompany()
    const activity = useActivity()
    const loading = company.loading || activity.loading
    if (loading) return (<Spinner/>)
    return (
        <section className="flex flex-col flex-1">
            <ManagementHeader breadcrumbs={[{label: "Home", href: "/dashboard"}, {label: "Company"}]} title="Company"/>
            <div className="flex justify-center w-full gap-5">
                <ProfileCard/>
                <GeneralCard/>
            </div>
        </section>
    )
}