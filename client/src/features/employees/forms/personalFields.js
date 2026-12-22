export const personalFields = [
    {name: "first_name", id: "first_name", type: "text", variant: "employee", required: true, label: {text: "First Name", show: true}},
    {name: "last_name", id: "last_name", type: "text", variant: "employee", required: true, label: {text: "Last Name", show: true}},
    {name: "email", id: "email", type: "email", variant: "employee", required: true, label: {text: "Email", show: true}},
    {name: "phone", id: "phone", type: "text", variant: "employee", required: true, label: {text: "Phone Number", show: true}},
    {name: "birth_date", id: "birth_date", type: "date", variant: "employee", required: true, label: {text: "Date Birth", show: true}},
    {name: "gender", id: "gender", type: "text", variant: "employee", required: true, label: {text: "Gender", show: true}},
    {name: "address", id: "address", type: "text", variant: "employee", required: true, label: {text: "Address", show: true}},
    {name: "country", id: "country", type: "text", variant: "employee", required: true, label: {text: "Country", show: true}},
]

export const personalBtnsFields = [
    {title: "Cancel", variant: "secondary", size: "sm"},
    {title: "Update", variant: "primary", size: "sm"}
]