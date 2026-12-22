import { employeeTabs } from "../../config/employeeTabs";
import Card from "../../../../components/dashboard/Card"
import ManagementTabs from "../../../../components/dashboard/management/ManagementTabs";

export default function ViewCard() {
    return (
        <Card className="w-[100%] h-fit flex-auto p-5">
            <ManagementTabs tabs={employeeTabs} variant="y"/>
        </Card>
    )
}