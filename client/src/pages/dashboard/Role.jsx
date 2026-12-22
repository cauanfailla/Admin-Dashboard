import ManagementHeader from "../../components/dashboard/management/ManagementHeader"
import { MdOutlineEdit } from "react-icons/md";
import PositionCard from "../../features/roles/components/PositionCard";
import DepartmentCard from "../../features/roles/components/DepartmentCard";
import Card from "../../components/dashboard/Card"
import { usePositions } from "../../features/roles/hook/PositionHook";
import { useDepartments } from "../../features/roles/hook/DepartmentHook";
import Spinner from "../../components/Spinner";

export default function RolePage() {
    const position = usePositions()

    const department = useDepartments()
    const loading = position.loading || department.loading

    if (loading) return <Spinner/>
    
    return (
        <section className="flex flex-col flex-1">
            <ManagementHeader breadcrumbs={[{label: "Home", href: "/dashboard"}, {label: "Team Roles"}]} title="Team Roles"/>
            <div className="flex justify-center w-full gap-5">
                <PositionCard/>
                <DepartmentCard/>
            </div>
        </section>
    )
}