export const leaveFields = [
    {name: "start_date", id: "start_date", type: "date", variant: "employee", required: true, label: {text: "Start Date", show: true}},
    {name: "end_date", id: "end_date", type: "date", variant: "employee", required: true, label: {text: "End Date", show: true}},
    {name: "type", id: "type", type: "select", variant: "primary", required: true, label: {text: "Type", show: true}, options: ["Vacation", "Sick", "Personal"]},
    {name: "status", id: "status", type: "select", variant: "primary", required: true, label: {text: "Status", show: true}, options: ["Open", "Close", "Pending"]},
]

export const leaveBtnsFields = [
    {title: "Cancel", variant: "secondary", size: "sm"},
    {title: "Create", variant: "primary", size: "sm"}
]