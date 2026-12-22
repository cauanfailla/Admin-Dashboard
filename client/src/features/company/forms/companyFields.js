export const companyFields = [
    {name: "email", id: "email", type: "email", variant: "employee", required: true, label: {text: "Email", show: true}},
    {name: "name", id: "name",type: "text", variant: "employee", required: true, label: {text: "Name", show: true}},
    {name: "phone", id: "phone", type: "text", variant: "employee", required: true, label: {text: "Phone Number", show: true}},
    {name: "industry", id: "industry", type: "text", variant: "employee", required: true, label: {text: "Industry", show: true}},
    {name: "address", id: "address", type: "text", variant: "employee", required: true, label: {text: "Address", show: true}},
]

export const companyBtnsFields = [
    {title: "Cancel", variant: "secondary", size: "sm"},
    {title: "Update", variant: "primary", size: "sm"}
]