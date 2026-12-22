import EmployeeProvider, {useEmployee} from "../../../features/employees/context/EmployeeContext"
import ManagementHeader from "../../../components/dashboard/management/ManagementHeader";
import EmployeeForm from "../../../features/employees/components/manage/EmployeeForm";
import Spinner from "../../../components/Spinner";

function ListContent() {
    const { loading } = useEmployee();
    if (loading) return <Spinner/>
    return (
        <section className="flex flex-col flex-1">  
            <section className="flex flex-col flex-1">
                <ManagementHeader title="Manage Employee" backTo="/employee" breadcrumbs={[{ label: "Employee", href: "/employee" }, { label: "Manage Employee" }]}/>
                <EmployeeForm/>
            </section>
        </section>
    )
}

export default function ManagePage() {
    return (
        <EmployeeProvider>
           <ListContent/>
        </EmployeeProvider>
    )
}