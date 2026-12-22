import EmployeeProvider, { useEmployee } from "../../../features/employees/context/EmployeeContext";
import EmployeeTable from "../../../features/employees/components/table/EmployeeTable";
import ListHeader from "../../../features/employees/components/list/ListHeader"
import ManagementHeader from "../../../components/dashboard/management/ManagementHeader"
import Card from "../../../components/dashboard/Card";
import Spinner from "../../../components/Spinner";

function ListContent() {
    const { loading } = useEmployee();
    if (loading) return <Spinner/>
    return (
        <section className="flex flex-col flex-1">  
            <ManagementHeader title="Employee Overview" breadcrumbs={[{label: "Home", href: '/dashboard'}, { label: "Employee" }]}/>  
            <Card className="p-5">
                <section className="mb-4 flex justify-between">
                    <ListHeader/>
                </section>
                <section>
                    <EmployeeTable/>
                </section>
            </Card> 
        </section>
    )
}

export default function ListPage() {
    return (
        <EmployeeProvider>
            <ListContent/>
        </EmployeeProvider>
    )
}