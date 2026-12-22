import EmployeeProvider, {useEmployee} from "../../../features/employees/context/EmployeeContext";
import { useLeaves } from "../../../features/employees/hook/LeaveHook";
import ManagementHeader from "../../../components/dashboard/management/ManagementHeader";
import ManagementTabs from "../../../components/dashboard/management/ManagementTabs"
import { employeeTabs } from "../../../features/employees/config/employeeTabs";
import ProfileCard from "../../../features/employees/components/view/ProfileCard";
import ViewCard from "../../../features/employees/components/view/ViewCard";
import { useParams } from "react-router-dom";
import Spinner from "../../../components/Spinner";
function ViewContent() {
    const { id } = useParams()
    const employees = useEmployee()
    const leaves = useLeaves(id)
    const loading = employees.loading || leaves.loading
    if (loading) return <Spinner/>
    return (
        <section className="flex flex-col flex-1">
            <ManagementHeader title="Employee Detail" backTo="/employee" breadcrumbs={[{ label: "Employee", href: "/employee" }, { label: "Employee Detail" }]}/>
            <div className="flex justify-center w-full gap-5">
                <ProfileCard/>
                <ViewCard/>
            </div>
        </section>        
    )
}

export default function ViewPage() {
    return (
        <EmployeeProvider>
            <ViewContent/>
        </EmployeeProvider>
    )
}