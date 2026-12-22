import { settingTabs } from "../../features/settings/config/settingsTabs"
import ManagementHeader from "../../components/dashboard/management/ManagementHeader"
import ManagementTabs from "../../components/dashboard/management/ManagementTabs";

export default function SettingsPage() {
    return (
        <>
            <section className="flex flex-col flex-1">
                <ManagementHeader breadcrumbs={[{label: "Home", href: "/dashboard"}, {label: "Settings"}]} title="Settings"/>
                <ManagementTabs tabs={settingTabs} variant="x"/>
            </section>
        </> 
    )
}