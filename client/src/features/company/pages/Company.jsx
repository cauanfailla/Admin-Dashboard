import ManagementHeader from "../../../components/dashboard/management/ManagementHeader"
import ManagementTabs from "../../../components/dashboard/management/ManagementTabs"
export default function Company() {
    return (
        <>
            <section className="flex flex-col flex-1">
                <ManagementHeader breadcrumbs={[{label: "Home", href: "/dashboard"}, {label: "Company"}]} title="Company"/>
                <ManagementTabs tabs={tabs} variant="y"/>
            </section>
        </>
    )
}   