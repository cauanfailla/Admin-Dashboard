export const jobFields = [
    {name: "position_id", id: "position_id", type: "select", variant: "primary", required: true, label: {text: "Position", show: true },  optionsKey: "positions"},
    {name: "status", id: "status", type: "select", variant: "primary", required: true, label: {text: "Status", show: true}, options: ["Active", "Dismiss", "On Leave"]},
    {name: "hire_date", id: "hire_date", type: "date", variant: "employee", required: true, label: {text: "Hire Date", show: true}},
    {name: "salary", id: "salary", type: "number", variant: "employee", required: true, label: {text: "Salary", show: true}},
]

export const jobBtnsFields = [
    {title: "Cancel", variant: "secondary", size: "sm"},
    {title: "Update", variant: "primary", size: "sm"}
]