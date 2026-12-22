export const employeeFields = [
    {name: "first_name", id: "first_name", type: "text", variant: "employee", required: true, label: {text: "First Name", show: true}},
    {name: "last_name", id: "last_name", type: "text", variant: "employee", required: true, label: {text: "Last Name", show: true}},
    {name: "birth_date", id: "birth_date", type: "date", variant: "employee", required: true, label: {text: "Date Birth", show: true}},
    {name: "phone", id: "phone", type: "text", variant: "employee", required: true, label: {text: "Phone Number", show: true}},
    {name: "gender", id: "gender", type: "text", variant: "employee", required: true, label: {text: "Gender", show: true}},
    {name: "address", id: "address", type: "text", variant: "employee", required: true, label: {text: "Address", show: true}},
    {name: "country", id: "country", type: "text", variant: "employee", required: true, label: {text: "Country", show: true}},
    {name: "position_id", id: "position_id", type: "select", variant: "primary", required: true, label: {text: "Role", show: true}, optionsKey: "positions",},
    {name: "level", id: "level", type: "select", variant: "primary", required: true, label: {text: "Level", show: true}, options: ["Junior", "Mid", "Senior"]},
    {name: "hire_date", id: "date", type: "date", variant: "employee", required: true, label: {text: "Hire Date", show: true}},
    {name: "status", id: "status", type: "select", variant: "primary", required: true, label: {text: "Status", show: true}, options: ["Active", "Dismiss", "On Leave"]},
    {name: "email", id: "email", type: "email", variant: "employee", required: true, label: {text: "Email", show: true}},
    {name: "salary", id: "salary", type: "number", variant: "employee", required: true, label: {text: "Salary", show: true}},
]

export const employeeBtnsFields = [
    {title: "Cancel", variant: "secondary", size: "sm"},
    {title: "Create", variant: "primary", size: "sm"}
]