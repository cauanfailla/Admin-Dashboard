import { useStatistic } from "../../context/StatisticContext.jsx";
import { formatCurrency } from "../../../../utils/formatters.js";
import Carousel from "../StatisticsCarousel.jsx";

export default function StatisticsSummary() {
    const {hire, departure, leave, status, avg_salary, departments_employees, loading} = useStatistic()
    const current_month = new Date().getMonth() + 1
    const hire_month = hire?.find(h => h.month_number == current_month)?.hires || 0
    const departure_month = departure?.find(d => d.month_number == current_month)?.departures || 0
    const leave_month = leave?.find(l => l.month_number == current_month)?.leaves || 0
    const active_month = status?.find(s => s.status == 'Active')?.count || 0
    const depart_titles = ["IT / Engineering", "Sales", "Human Resources", "Administration"]
    const depart_datas = depart_titles.map((m)=>{return departments_employees?.find(d=> d.department_name == m)?.count || 0})
    const salary_datas = depart_titles.map((m)=>{return avg_salary?.find(a=> a.department_name == m)?.average_salary || 0})

    const contents = []
    const content_datas = [
        {title: "Employee", titles: ["New Hires", "On Leave", "Departed", "Active"], datas: [hire_month, leave_month, departure_month, active_month]},

        {title: "Department", titles: [depart_titles[0], depart_titles[1], depart_titles[2], depart_titles[3]], datas: [depart_datas[0], depart_datas[1], depart_datas[2], depart_datas[3]]},

        {title: "Salary", titles: [depart_titles[0], depart_titles[1], depart_titles[2], depart_titles[3]], datas: [formatCurrency(salary_datas[0]), formatCurrency(salary_datas[1]), formatCurrency(salary_datas[2]), formatCurrency(salary_datas[3])]}
    ]
    
    content_datas.map((c)=>{
        contents.push(
            <div>
                <h1 className="font-medium text-sm">{c.title}</h1>
                <div className="grid grid-cols-2 w-fit gap-x-10">
                    {c.titles.map((t, index)=>(
                        <div className="flex text-sm font-light  gap-3 mt-2 items-center">
                            <p className="font-semibold">{c.datas[index]}</p>
                            <p className="">{t}</p>
                        </div>
                    ))}
                </div>
            </div>
        )
    })

    return ( 
        <Carousel title="Weekly Summary" subtitle="Total month" contents={contents} variant="summary" />
    )
}