import StatisticProvider, { useStatistic } from "../../features/statistics/context/StatisticContext"
import SummaryCard from "../../features/statistics/components/widgets/SummaryCard"
import MetricCard from "../../features/statistics/components/widgets/MetricCard";
import MetricChart from "../../features/statistics/components/charts/MetricChart";
import HiringVsDeparturesChart from "../../features/statistics/components/charts/HiringVsDeparturesChart";
import Spinner from "../../components/Spinner";

function DashboardContent() {
    const { loading, error } = useStatistic();
    if (loading) return <Spinner/>

    return (
        <section className="flex flex-col justify-start gap-5 flex-1 ">
            <section className="grid grid-cols-1 1md:grid-cols-2 w-[100%] flex-1 min-h-[800px] sm:min-h-[600px] 1md:min-h-[200px] max-h-[280px] justify-between gap-5">
                <div className="w-full ">
                    <SummaryCard/>
                </div>
                <div className="flex flex-col gap-y-5 w-[100%]">
                    <MetricCard/>
                    <MetricChart/>
                </div>
            </section>
            <HiringVsDeparturesChart/>
        </section>
    )
}

export default function DashboardPage() {
    return (
        <StatisticProvider>
            <DashboardContent/>
        </StatisticProvider>
    )
}