import ManagementHeader from "../../components/dashboard/management/ManagementHeader"
import FullCalendarWidget from "../../features/calendar/components/CalendarWidget"
import Card from "../../components/dashboard/Card"
export default function CalendarPage() {
    return (
        <>
            <section className="flex flex-col flex-1">        
                <ManagementHeader breadcrumbs={[{label: "Home", href: "/dashboard"}, {label: "Calendar"}]} title="Calendar"/>
                <Card className="p-5">
                    <FullCalendarWidget/>
                </Card>
            </section>
        </>
    )
}