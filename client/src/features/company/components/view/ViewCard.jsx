import Card from "../../../../components/dashboard/Card";
import ManagementTabs from "../../../../components/dashboard/management/ManagementTabs";
import { companyTabs } from "../../config/companyTabs";

export default function GeneralCard() {
    return (
        <Card className="w-[100%] h-fit flex-auto p-5">
            <div>
                <ManagementTabs tabs={companyTabs} variant="y"/>
            </div>
        </Card>
    )
}